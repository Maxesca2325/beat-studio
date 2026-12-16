// Beat Studio MCP server — Streamable HTTP JSON-RPC, stateless.
// Auth: static bearer for Lucas (BEAT_STUDIO_MCP_TOKEN) or OAuth 2.1 access tokens for Gemini.
import { OAUTH_SCOPE, publicOrigin, verifyAccessToken } from '../lib/oauth.js';
import { exportPlan } from '../lib/mastering.js';
import { GENRES, TRACKS, SCALES, PROGRESSIONS, NOTE_NAMES, newProject, generateBeat, ensureProject, syncMelodicPatterns, projectToMidi, guidelines, traditionsFor, mixPresetsFor, sampleBankFor, applyMixPreset, instrumentsFor, drumKitsFor, loopsFor, transformPianoRoll, editArrangement, setAutomation, createTransition, createVariation, generateCounterMelody, analyzeProject, autoMixCorrect, artDirectionFor } from '../lib/beat.js';

const projectSchema = { type:'object', description:'Projet Beat Studio complet (JSON). Chaque outil le renvoie mis à jour : conserve-le et renvoie-le à l’appel suivant.', additionalProperties:true };

const TOOLS = [
  { name:'get_beat_guidelines', description:'Contexte musical mondial de Beat Studio, instrumental uniquement (aucune voix produite ; voiceSpace = poche laissée libre pour un interprète futur) : direction artistique (intention émotionnelle, espace voix, hook mémorable, référence sans copie, anti-générique/anti-IA, densité, registre, question/réponse, dramaturgie), traditions des grands beatmakers (codes drums/808/groove/mélodie/arrangement/mix, anti-amateur), règles par genre/région/tradition/ambiance. À appeler avant de créer un beat, intention d’abord. Filtres : genre, region, tradition (ex. us_trap, drill_uk_ny, konpa_gouyad, amapiano, france_rap), mood, intention (triomphe, melancolie, tension_menace, celebration, intimite, nostalgie, urgence, liberation, reve_hypnose, rage_controlee), voiceSpace (grand_ouvert, equilibre, hook_devant, piste_danse, instrumental_plein), hookType (motif_melodique, motif_chantant, signature_rythmique, hook_basse, stab_accords, question_reponse, texture_signature, silence_et_drop).',
    inputSchema:{type:'object',properties:{genre:{type:'string'},region:{type:'string'},tradition:{type:'string'},mood:{type:'string'},intention:{type:'string',description:'Intention émotionnelle : triomphe, melancolie, tension_menace, celebration, intimite, nostalgie, urgence, liberation, reve_hypnose, rage_controlee (alias FR/EN acceptés).'},voiceSpace:{type:'string',description:'Poche laissée à une voix future : grand_ouvert, equilibre, hook_devant, piste_danse, instrumental_plein.'},hookType:{type:'string',description:'Type de hook : motif_melodique, motif_chantant, signature_rythmique, hook_basse, stab_accords, question_reponse, texture_signature, silence_et_drop.'}}} },
  { name:'list_art_direction', description:'Direction artistique instrumentale en JSON : intentions émotionnelles, profils d’espace voix (poche pour interprète futur, aucune voix produite), types de hook mémorables, règles densité/registre/question-réponse/dramaturgie/référence sans copie/anti-générique. Filtrable par genre, tradition, mood, intention, voiceSpace, hookType ; une intention explicite n’est jamais écartée par genre/tradition (écart signalé dans notes), valeurs inconnues signalées dans unmatched.',
    inputSchema:{type:'object',properties:{genre:{type:'string'},tradition:{type:'string'},mood:{type:'string'},intention:{type:'string'},voiceSpace:{type:'string'},hookType:{type:'string'}}} },
  { name:'list_producer_traditions', description:'Liste les traditions de beatmakers du monde intégrées (codes uniquement, aucune imitation), filtrables par genre/région/tradition.',
    inputSchema:{type:'object',properties:{genre:{type:'string'},region:{type:'string'},tradition:{type:'string'}}} },
  { name:'list_sample_bank', description:'Banque de samples vérifiée par licence (CC0/CC BY hébergeables vs local-only vs exclus), filtrable par tradition/hosting/category. Métadonnées seulement : aucun audio hébergé pour l’instant, plan inclus.',
    inputSchema:{type:'object',properties:{tradition:{type:'string'},hosting:{type:'string'},category:{type:'string'}}} },
  { name:'list_mix_presets', description:'Presets de mix/master par tradition (niveaux dB, EQ, reverb/delay, sidechain, largeur, sub mono, LUFS/TP streaming et club), filtrables par tradition/genre.',
    inputSchema:{type:'object',properties:{tradition:{type:'string'},genre:{type:'string'}}} },
  { name:'apply_mix_preset', description:'Applique le preset de mix d’une tradition au projet (niveaux/reverb/delay par piste, cible LUFS/TP stampée dans project.mixPreset). Sans tradition : preset par défaut du genre.',
    inputSchema:{type:'object',properties:{project:projectSchema,tradition:{type:'string'}},required:['project']} },
  { name:'list_instruments', description:'Instruments multisamplés légaux (CC0/CC BY/original), zones, provenance, fallback synthèse.', inputSchema:{type:'object',properties:{track:{type:'string'},kind:{type:'string'}}} },
  { name:'list_drum_kits', description:'Kits drums/808 légaux, couches transient/body/tail, provenance et fallback.', inputSchema:{type:'object',properties:{}} },
  { name:'list_loops', description:'Loops originales ou CC0 curées avec provenance; aucun pack local-only redistribué.', inputSchema:{type:'object',properties:{genre:{type:'string'}}} },
  { name:'transform_piano_roll', description:'Piano-roll pro: quantize, humanize, velocity, sustain pedal, snap gamme, accords, transpose.', inputSchema:{type:'object',properties:{project:projectSchema,track:{type:'string'},quantize:{type:'number'},grid:{type:'number'},humanize:{type:'number'},velocity:{type:'number'},velocityScale:{type:'number'},sustain:{type:'number'},snapToScale:{type:'boolean'},chord:{type:'string'},transpose:{type:'number'},seed:{type:'number'}},required:['project','track']} },
  { name:'edit_arrangement', description:'Arrangement libre: sections, ajouter/dupliquer/retirer/déplacer, variations et transitions par section.', inputSchema:{type:'object',properties:{project:projectSchema,sections:{type:'array',items:{type:'object'}},addSection:{type:'object'},duplicateSection:{type:'number'},removeSection:{type:'number'},moveSection:{type:'array',items:{type:'number'}}},required:['project']} },
  { name:'set_automation', description:'Automation par piste/paramètre/section/pas (vol, pan, filter, reverb, delay, eq...).', inputSchema:{type:'object',properties:{project:projectSchema,track:{type:'string'},param:{type:'string'},section:{type:'number'},step:{type:'number'},value:{type:'number'},curve:{type:'string'}},required:['project']} },
  { name:'create_transition', description:'Crée transition riser/fill/impact avant hook/drop.', inputSchema:{type:'object',properties:{project:projectSchema,section:{type:'number'},type:{type:'string'},intensity:{type:'number'}},required:['project']} },
  { name:'create_variation', description:'Variation originale de section sur pistes choisies, hook conservé.', inputSchema:{type:'object',properties:{project:projectSchema,section:{type:'number'},name:{type:'string'},tracks:{type:'array',items:{type:'string'}},seed:{type:'number'}},required:['project']} },
  { name:'generate_counter_melody', description:'Contre-mélodie originale dans les silences, registre inférieur.', inputSchema:{type:'object',properties:{project:projectSchema,seed:{type:'number'}},required:['project']} },
  { name:'analyze_project', description:'Analyse densité, sub, reverb, automation, transitions et problèmes de mix.', inputSchema:{type:'object',properties:{project:projectSchema},required:['project']} },
  { name:'auto_mix_correct', description:'Correction mix automatique: niveaux, EQ poche, compression, sidechain, sub centré.', inputSchema:{type:'object',properties:{project:projectSchema,keepEq:{type:'boolean'}},required:['project']} },
  { name:'list_genres', description:'Liste les genres mondiaux supportés avec BPM, gamme, swing et codes.',
    inputSchema:{type:'object',properties:{}} },
  { name:'list_presets', description:'Liste les pistes et leurs presets de sons.',
    inputSchema:{type:'object',properties:{}} },
  { name:'create_beat_project', description:'Crée un projet de beat (avec génération initiale) et renvoie le projet JSON complet.',
    inputSchema:{type:'object',properties:{title:{type:'string'},genre:{type:'string'},region:{type:'string'},bpm:{type:'number'},key:{type:'number',description:'0=C … 11=B'},scale:{type:'string'},mood:{type:'string'},tradition:{type:'string'},progression:{type:'string'},energy:{type:'number'},complexity:{type:'number'},seed:{type:'number'}}} },
  { name:'generate_beat', description:'(Re)génère tout le beat du projet selon ses règles de genre/tonalité/énergie.',
    inputSchema:{type:'object',properties:{project:projectSchema,seed:{type:'number'}},required:['project']} },
  { name:'set_genre', description:'Change le genre du projet (adapte BPM/gamme/swing/région) et régénère.',
    inputSchema:{type:'object',properties:{project:projectSchema,genre:{type:'string'},tradition:{type:'string'},seed:{type:'number'}},required:['project','genre']} },
  { name:'set_bpm', description:'Change le BPM du projet.',
    inputSchema:{type:'object',properties:{project:projectSchema,bpm:{type:'number'}},required:['project','bpm']} },
  { name:'set_key', description:'Change la tonalité (0=C … 11=B) et/ou la gamme, puis régénère les notes.',
    inputSchema:{type:'object',properties:{project:projectSchema,key:{type:'number'},scale:{type:'string'},seed:{type:'number'}},required:['project']} },
  { name:'regenerate_track', description:'Régénère une seule piste du projet.',
    inputSchema:{type:'object',properties:{project:projectSchema,track:{type:'string'},seed:{type:'number'}},required:['project','track']} },
  { name:'edit_pattern', description:'Édite le pattern 32 pas d’une piste drum (tableau de 32 vélocités 0..1).',
    inputSchema:{type:'object',properties:{project:projectSchema,track:{type:'string'},pattern:{type:'array',items:{type:'number'}}},required:['project','track','pattern']} },
  { name:'edit_piano_roll', description:'Remplace les notes d’une piste mélodique (bass/chords/melody/pad). Note = {step 0..31, note MIDI, len en pas, vel 0..1}.',
    inputSchema:{type:'object',properties:{project:projectSchema,track:{type:'string'},notes:{type:'array',items:{type:'object',properties:{step:{type:'number'},note:{type:'number'},len:{type:'number'},vel:{type:'number'}},required:['step','note']}}},required:['project','track','notes']} },
  { name:'mix_track', description:'Mix pro par piste: vol, pan, mute, solo, preset, filter, reverb, delay, EQ 3 bandes, compression, sidechain, instrument/sample.',
    inputSchema:{type:'object',properties:{project:projectSchema,track:{type:'string'},vol:{type:'number'},pan:{type:'number'},mute:{type:'boolean'},solo:{type:'boolean'},preset:{type:'string'},filter:{type:'number'},reverb:{type:'number'},delay:{type:'number'},eq:{type:'object'},comp:{type:'object'},sidechain:{type:'object'},reverbSize:{type:'number'},delayTime:{type:'number'},delayFeedback:{type:'number'},instrument:{type:'string'},sample:{type:'object'}},required:['project','track']} },
  { name:'export_midi', description:'Exporte le projet en MIDI multipiste (base64).',
    inputSchema:{type:'object',properties:{project:projectSchema},required:['project']} },
  { name:'export_wav', description:'Prépare l’export WAV 44,1 kHz 16 bits masterisé : rendu navigateur Beat Studio (WebAudio), LUFS intégré/true peak mesurés (approx. BS.1770), gain vers la cible streaming du mixPreset + limiteur lookahead, valeurs mesurées affichées. Renvoie le projet prêt à importer, le plan (sampleRate 44100, mp3Preview automatique sur le même master) et les instructions exactes.',
    inputSchema:{type:'object',properties:{project:projectSchema,sampleRate:{type:'number',enum:[44100],default:44100,description:'Fréquence d’export, fixée à 44100 Hz par défaut.'},mp3Preview:{type:'boolean',default:true,description:'Préparer aussi l’aperçu MP3 automatique (même master) après le WAV.'}},required:['project']} },
  { name:'export_mp3', description:'Prépare l’export MP3 aperçu 320 kbps 44,1 kHz : même master mesuré LUFS/true peak que le WAV (réutilisé automatiquement après un export WAV), encodeur lamejs chargé à la demande dans un worker isolé du navigateur. Renvoie le projet, le plan (sampleRate 44100, mp3Preview) et les instructions exactes.',
    inputSchema:{type:'object',properties:{project:projectSchema,sampleRate:{type:'number',enum:[44100],default:44100},mp3Preview:{type:'boolean',default:true}},required:['project']} },
  { name:'export_stems', description:'Prépare l’export stems WAV 44,1 kHz 16 bits par piste : rendu navigateur sans normalisation loudness ni limiteur master (niveaux relatifs préservés, mute/solo ignorés, reverb/delay inclus, plafond sécurité -1 dBTP). Renvoie le projet, le plan (sampleRate 44100, mp3Preview mix complet seulement) et les instructions.',
    inputSchema:{type:'object',properties:{project:projectSchema,sampleRate:{type:'number',enum:[44100],default:44100},mp3Preview:{type:'boolean',default:false,description:'Aperçu MP3 du mix complet seulement, pas des stems.'}},required:['project']} },
  { name:'list_projects', description:'MVP stateless : aucun stockage serveur. Les projets vivent côté agent/client (JSON) ou dans le navigateur (localStorage).',
    inputSchema:{type:'object',properties:{}} },
  { name:'get_project', description:'Valide/normalise un projet JSON et le renvoie complet.',
    inputSchema:{type:'object',properties:{project:projectSchema},required:['project']} }
];

function textResult(text){return{content:[{type:'text',text}]}}
function jsonResult(obj){return textResult(JSON.stringify(obj))}
function callTool(name,args={}){
  switch(name){
    case 'get_beat_guidelines': return textResult(guidelines(args));
    case 'list_art_direction': return jsonResult(artDirectionFor(args));
    case 'list_producer_traditions': return jsonResult(traditionsFor(args));
    case 'list_sample_bank': return jsonResult(sampleBankFor(args));
    case 'list_mix_presets': return jsonResult(mixPresetsFor(args));
    case 'apply_mix_preset': return jsonResult(applyMixPreset(ensureProject(args.project),args.tradition));
    case 'list_instruments': return jsonResult(instrumentsFor(args));
    case 'list_drum_kits': return jsonResult(drumKitsFor(args));
    case 'list_loops': return jsonResult(loopsFor(args));
    case 'transform_piano_roll': return jsonResult(transformPianoRoll(ensureProject(args.project),args.track,args,SCALES,syncMelodicPatterns));
    case 'edit_arrangement': return jsonResult(editArrangement(ensureProject(args.project),args));
    case 'set_automation': return jsonResult(setAutomation(ensureProject(args.project),args));
    case 'create_transition': return jsonResult(createTransition(ensureProject(args.project),args));
    case 'create_variation': return jsonResult(createVariation(ensureProject(args.project),args,(p,seed)=>generateBeat(p,seed),syncMelodicPatterns));
    case 'generate_counter_melody': return jsonResult(generateCounterMelody(ensureProject(args.project),args,SCALES,syncMelodicPatterns));
    case 'analyze_project': return jsonResult(analyzeProject(ensureProject(args.project)));
    case 'auto_mix_correct': return jsonResult(autoMixCorrect(ensureProject(args.project),args));
    case 'list_genres': return jsonResult(Object.entries(GENRES).map(([id,g])=>({id,label:g.label,region:g.region,bpm:g.bpm,scale:g.scale,swing:g.swing,info:g.info})));
    case 'list_presets': return jsonResult(TRACKS.map(t=>({id:t.id,name:t.name,type:t.type,group:t.group,presets:t.presets})));
    case 'create_beat_project': return jsonResult(generateBeat(newProject(args),args.seed??Date.now()));
    case 'generate_beat': return jsonResult(generateBeat(ensureProject(args.project),args.seed??Date.now()));
    case 'set_genre': {
      if(!GENRES[args.genre])throw new Error('Genre inconnu: '+args.genre+'. Voir list_genres.');
      const p=ensureProject(args.project);const g=GENRES[args.genre];
      p.genre=args.genre;p.region=g.region;p.bpm=g.bpm;p.scale=g.scale;p.swing=g.swing;
      return jsonResult(applyMixPreset(generateBeat(p,args.seed??Date.now()),args.tradition));}
    case 'set_bpm': {const p=ensureProject(args.project);p.bpm=Math.max(50,Math.min(200,+args.bpm||p.bpm));return jsonResult(p)}
    case 'set_key': {const p=ensureProject(args.project);
      if(args.key!==undefined)p.key=Math.max(0,Math.min(11,+args.key||0));
      if(args.scale){if(!SCALES[args.scale])throw new Error('Gamme inconnue: '+args.scale);p.scale=args.scale}
      return jsonResult(generateBeat(p,args.seed??Date.now()));}
    case 'regenerate_track': {
      if(!TRACKS.some(t=>t.id===args.track))throw new Error('Piste inconnue: '+args.track);
      const p=ensureProject(args.project);
      const fresh=generateBeat(JSON.parse(JSON.stringify(p)),args.seed??Date.now());
      p.tracks[args.track]=fresh.tracks[args.track];
      return jsonResult(syncMelodicPatterns(p));}
    case 'edit_pattern': {
      if(!TRACKS.some(t=>t.id===args.track))throw new Error('Piste inconnue: '+args.track);
      const p=ensureProject(args.project);
      p.tracks[args.track].pattern=Array.from({length:32},(_,i)=>Math.max(0,Math.min(1,+((args.pattern||[])[i])||0)));
      return jsonResult(p);}
    case 'edit_piano_roll': {
      const def=TRACKS.find(t=>t.id===args.track);
      if(!def||def.type!=='melodic')throw new Error('Piste mélodique requise (bass/chords/melody/pad): '+args.track);
      const p=ensureProject(args.project);
      p.tracks[args.track].notes=(args.notes||[]).map(n=>({step:Math.max(0,Math.min(31,+n.step||0)),note:Math.max(0,Math.min(127,+n.note||60)),len:Math.max(1,+n.len||2),vel:Math.max(0,Math.min(1,n.vel??0.8))}));
      return jsonResult(syncMelodicPatterns(p));}
    case 'mix_track': {
      if(!TRACKS.some(t=>t.id===args.track))throw new Error('Piste inconnue: '+args.track);
      const p=ensureProject(args.project);const tr=p.tracks[args.track];
      for(const k of ['vol','pan','mute','solo','preset','filter','reverb','delay','eq','comp','sidechain','reverbSize','delayTime','delayFeedback','instrument','sample'])if(args[k]!==undefined)tr[k]=args[k];
      return jsonResult(p);}
    case 'export_midi': {
      const p=ensureProject(args.project);const buf=projectToMidi(p);
      return jsonResult({format:'midi',filename:(p.title||'beat').replace(/[^\w-]+/g,'-')+'.mid',mime:'audio/midi',base64:buf.toString('base64'),bytes:buf.length});}
    case 'export_wav':
    case 'export_mp3':
    case 'export_stems': {
      const p=ensureProject(args.project);
      const format=name==='export_wav'?'wav':name==='export_mp3'?'mp3':'stems-wav';
      return jsonResult({...exportPlan(p,format,args),project:p});}
    case 'list_projects': return jsonResult({storage:'stateless',projects:[],note:'Aucun stockage serveur au MVP : conserve le projet JSON côté agent, ou sauvegarde-le dans le navigateur Beat Studio (localStorage).'});
    case 'get_project': return jsonResult(ensureProject(args.project));
    default: throw new Error('Outil inconnu: '+name);
  }
}

function authorized(req){
  const expected=process.env.BEAT_STUDIO_MCP_TOKEN;
  if(!expected)return null;
  const auth=req.headers.authorization||'';
  const bearer=auth.startsWith('Bearer ')?auth.slice(7):'';
  const given=bearer||req.headers['x-mcp-token']||'';
  if(given.length===expected.length){
    let diff=0;for(let i=0;i<expected.length;i++)diff|=given.charCodeAt(i)^expected.charCodeAt(i);
    if(diff===0)return true;
  }
  return Boolean(bearer && verifyAccessToken(req,bearer));
}
function unauthorized(req,res){
  const metadata=`${publicOrigin(req)}/.well-known/oauth-protected-resource/mcp`;
  res.setHeader('WWW-Authenticate','Bearer '+"resource_metadata=\""+metadata+'\", scope=\"'+OAUTH_SCOPE+'\"');
  return res.status(401).json({error:'Unauthorized: bearer or OAuth access token required.'});
}

export default async function handler(req,res){
  res.setHeader('Access-Control-Allow-Origin','*');
  res.setHeader('Access-Control-Allow-Headers','Content-Type, Authorization, Mcp-Session-Id, MCP-Protocol-Version');
  res.setHeader('Access-Control-Allow-Methods','GET, POST, OPTIONS');
  if(req.method==='OPTIONS')return res.status(204).end();
  const auth=authorized(req);
  if(auth===null)return res.status(503).json({error:'MCP token not configured: set BEAT_STUDIO_MCP_TOKEN in Vercel environment variables.'});
  if(!auth)return unauthorized(req,res);
  if(req.method==='GET'){
    return res.status(200).json({name:'beat-studio-mcp',version:'1.1.0',transport:'streamable-http',
      auth:'Static bearer (Lucas) or OAuth 2.1 access token (Gemini)',tools:TOOLS.map(t=>t.name)});
  }
  if(req.method!=='POST')return res.status(405).json({error:'Method not allowed'});
  let body=req.body;
  if(typeof body==='string'){try{body=JSON.parse(body)}catch{return res.status(400).json({error:'Invalid JSON'})}}
  const messages=Array.isArray(body)?body:[body];
  const replies=[];
  for(const msg of messages){
    if(!msg||msg.jsonrpc!=='2.0')continue;
    const {id,method,params}=msg;
    try{
      if(method==='initialize'){
        replies.push({jsonrpc:'2.0',id,result:{protocolVersion:params?.protocolVersion||'2025-03-26',
          capabilities:{tools:{}},serverInfo:{name:'beat-studio',version:'1.1.0'},
          instructions:'Beat Studio : studio instrumental mondial pilotable par agent, aucune voix produite (voiceSpace = poche laissée libre pour un interprète futur). Appelle get_beat_guidelines (intention/voiceSpace/hookType/genre/region/tradition/mood) avant de créer un beat, intention émotionnelle d’abord ; list_art_direction donne le même contexte en JSON. Traditions et références = codes et paramètres, jamais imitation ni copie. Projet stateless : conserve et renvoie le JSON complet à chaque appel.'}});
      }else if(method==='notifications/initialized'||method?.startsWith('notifications/')){
        // no reply
      }else if(method==='ping'){
        replies.push({jsonrpc:'2.0',id,result:{}});
      }else if(method==='tools/list'){
        replies.push({jsonrpc:'2.0',id,result:{tools:TOOLS}});
      }else if(method==='tools/call'){
        try{replies.push({jsonrpc:'2.0',id,result:callTool(params?.name,params?.arguments||{})})}
        catch(e){replies.push({jsonrpc:'2.0',id,result:{content:[{type:'text',text:'Erreur: '+e.message}],isError:true}})}
      }else if(id!==undefined){
        replies.push({jsonrpc:'2.0',id,error:{code:-32601,message:'Method not found: '+method}});
      }
    }catch(e){
      if(id!==undefined)replies.push({jsonrpc:'2.0',id,error:{code:-32603,message:e.message}});
    }
  }
  if(replies.length===0)return res.status(202).end();
  return res.status(200).json(Array.isArray(body)?replies:replies[0]);
}
