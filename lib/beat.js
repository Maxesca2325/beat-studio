// Beat Studio core rules shared by the MCP server.
// No closed AI here: musical context lives in the tool, external agents pilot it.
import { traditionLines } from './producerTraditions.js';
import { applyMixPreset, mixPresetLines } from './mixPresets.js';
import { sampleBankLines } from './sampleBank.js';
import { instrumentLines } from './instruments.js';
import { defaultMix, normalizeProProject, creativeGuidelines } from './proTools.js';
import { artDirectionLines } from './artDirection.js';
export { MIX_PRESETS, GENRE_DEFAULT_TRADITION, applyMixPreset, mixPresetsFor } from './mixPresets.js';
export { SAMPLE_BANK, SAMPLE_HOSTING_PLAN, sampleBankFor } from './sampleBank.js';
export { PRODUCER_TRADITIONS, ANTI_AMATEUR_RULES, traditionsFor } from './producerTraditions.js';
export { INSTRUMENTS, DRUM_KITS, LOOPS, instrumentsFor, drumKitsFor, loopsFor } from './instruments.js';
export { transformPianoRoll, editArrangement, setAutomation, createTransition, createVariation, generateCounterMelody, analyzeProject, autoMixCorrect, normalizeProProject } from './proTools.js';
export { EXPORT_SAMPLE_RATE, MP3_PREVIEW_BITRATE_KBPS, streamingTarget, measureLoudness, masterChannels, exportPlan } from './mastering.js';
export { INTENTIONS, VOICE_SPACE_PROFILES, HOOK_TYPES, ART_DIRECTION_PRINCIPLES, artDirectionFor } from './artDirection.js';

export const NOTE_NAMES = ['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];
export const SCALES = {
  minor:[0,2,3,5,7,8,10], major:[0,2,4,5,7,9,11], dorian:[0,2,3,5,7,9,10],
  phrygian:[0,1,3,5,7,8,10], harmonicMinor:[0,2,3,5,7,8,11],
  pentatonicMinor:[0,3,5,7,10], pentatonicMajor:[0,2,4,7,9], hijaz:[0,1,4,5,7,8,10]
};
export const PROGRESSIONS = {
  'i-VI-III-VII':[0,5,2,6],'i-iv-VI-V':[0,3,5,4],'i-VII-VI-VII':[0,6,5,6],
  'I-V-vi-IV':[0,4,5,3],'vi-IV-I-V':[5,3,0,4],'ii-V-I':[1,4,0,0],
  'i-III-VII-IV':[0,2,6,3],'Andalouse i-VII-VI-V':[0,6,5,4]
};
export const TRACKS = [
  {id:'kick',name:'Kick',type:'drum',group:'drums',presets:['Studio punchy','Boom bap rond','Club profond','Acoustique']},
  {id:'snare',name:'Snare / Clap',type:'drum',group:'drums',presets:['Snare studio','Clap large','Rim sec','Layer snare+clap']},
  {id:'hat',name:'Hi-hat fermé',type:'drum',group:'drums',presets:['Hat fin','Hat trap','Hat sec','Hat shaker']},
  {id:'openhat',name:'Hi-hat ouvert',type:'drum',group:'drums',presets:['Open doux','Open club','Open long']},
  {id:'perc',name:'Percussions',type:'drum',group:'drums',presets:['Shaker','Congas synth','Claves','Tambourin']},
  {id:'bass',name:'808 / Basse',type:'melodic',group:'bass',base:36,presets:['808 glissante','Basse ronde','Basse funk','Sub propre']},
  {id:'chords',name:'Accords',type:'melodic',group:'music',base:60,presets:['Piano feutré','Rhodes chaud','Guitare pincée','Synth doux']},
  {id:'melody',name:'Mélodie',type:'melodic',group:'music',base:72,presets:['Pluck clair','Flûte douce','Lead rond','Cloche feutrée']},
  {id:'pad',name:'Pad / Arpège',type:'melodic',group:'music',base:60,presets:['Pad chaud','Arpège cristallin','Cordes douces','Chœur synth']},
  {id:'fx',name:'FX',type:'drum',group:'fx',presets:['Impact doux','Riser filtré','Vinyle','Transition air']}
];
const P = s => s.padEnd(32,'.').slice(0,32);
export const GENRES = {
  trap:{label:'Trap',region:'USA',bpm:140,scale:'minor',swing:4,info:'808 glissante, hats rapides, espace, mélodie sombre et simple.',kick:P('x.....x...x.....x.....x...x.....'),snare:P('....x.......x.......x.......x...'),hat:P('x.x.x.x.x.x.x.x.x.x.x.x.x.x.x.x.'),openhat:P('..............x...............x.'),perc:P('..x...x...x...x...x...x...x...x.'),bassRhythm:[0,6,10,16,22,26],density:.34},
  drill:{label:'Drill',region:'USA / UK',bpm:142,scale:'minor',swing:7,info:'Kick syncopé, 808 qui glisse, piano sombre, hats décalés.',kick:P('x.....x....x....x.....x....x....'),snare:P('....x.......x.......x.......x...'),hat:P('x..x.x..x..x.x..x..x.x..x..x.x..'),openhat:P('..............................x.'),perc:P('....x.......x.......x.......x...'),bassRhythm:[0,7,11,16,23,27],density:.28},
  boombap:{label:'Boom bap',region:'USA',bpm:90,scale:'dorian',swing:14,info:'Swing marqué, kick rond, snare sèche, accords jazzy.',kick:P('x......x..x.....x......x..x.....'),snare:P('....x.......x.......x.......x...'),hat:P('x.x.x.x.x.x.x.x.x.x.x.x.x.x.x.x.'),openhat:P('..............x...............x.'),perc:P('..x...x...x...x...x...x...x...x.'),bassRhythm:[0,7,10,16,23,26],density:.3},
  rnb:{label:'R&B',region:'USA',bpm:82,scale:'dorian',swing:10,info:'Accords riches, basse ronde, drums doux, beaucoup d’air.',kick:P('x......x....x...x......x....x...'),snare:P('....x.......x.......x.......x...'),hat:P('x...x...x...x...x...x...x...x...'),openhat:P('..............................x.'),perc:P('..x.......x...x...x.......x...x.'),bassRhythm:[0,10,16,26],density:.26},
  pop:{label:'Pop',region:'Global',bpm:112,scale:'major',swing:2,info:'Refrain clair, drums droits, accords lumineux, mélodie mémorable.',kick:P('x.......x.......x.......x.......'),snare:P('....x.......x.......x.......x...'),hat:P('x.x.x.x.x.x.x.x.x.x.x.x.x.x.x.x.'),openhat:P('..............x...............x.'),perc:P('..x...x...x...x...x...x...x...x.'),bassRhythm:[0,8,16,24],density:.42},
  konpa:{label:'Konpa moderne',region:'Haïti / Caraïbe',bpm:104,scale:'major',swing:6,info:'Guitare rythmique, basse dansante, percussions chaudes, accords ouverts.',kick:P('x.......x.......x.......x.......'),snare:P('....x.......x.......x.......x...'),hat:P('x.x.x.x.x.x.x.x.x.x.x.x.x.x.x.x.'),openhat:P('......x.......x.......x.......x.'),perc:P('x..x..x.x..x..x.x..x..x.x..x..x.'),bassRhythm:[0,6,8,14,16,22,24,30],density:.48},
  dancehall:{label:'Dancehall',region:'Caraïbe',bpm:100,scale:'minor',swing:5,info:'Riddim sec, kick/snare en dialogue, basse courte et rebondissante.',kick:P('x..x....x..x....x..x....x..x....'),snare:P('....x..x....x.......x..x....x...'),hat:P('x.x.x.x.x.x.x.x.x.x.x.x.x.x.x.x.'),openhat:P('..............x...............x.'),perc:P('..x...x...x...x...x...x...x...x.'),bassRhythm:[0,6,10,16,22,26],density:.36},
  afrobeat:{label:'Afrobeat',region:'Afrique',bpm:108,scale:'dorian',swing:8,info:'Percussions en couches, guitare répétitive, basse groovy, joie rythmique.',kick:P('x.......x.......x.......x.......'),snare:P('....x.......x.......x.......x...'),hat:P('x.x.x.x.x.x.x.x.x.x.x.x.x.x.x.x.'),openhat:P('......x.......x.......x.......x.'),perc:P('x..x.x..x..x.x..x..x.x..x..x.x..'),bassRhythm:[0,6,8,14,16,22,24,30],density:.5},
  amapiano:{label:'Amapiano',region:'Afrique du Sud',bpm:112,scale:'dorian',swing:9,info:'Log drum, shakers, accords jazzy, espace club élégant.',kick:P('x.......x.......x.......x.......'),snare:P('....x.......x.......x.......x...'),hat:P('x.x.x.x.x.x.x.x.x.x.x.x.x.x.x.x.'),openhat:P('..............x...............x.'),perc:P('x..x..x.x..x..x.x..x..x.x..x..x.'),bassRhythm:[0,6,11,16,22,27],density:.38},
  reggaeton:{label:'Reggaeton / Dembow',region:'Amérique latine',bpm:94,scale:'minor',swing:3,info:'Dembow reconnaissable, basse simple, hook direct.',kick:P('x..x..x.x..x..x.x..x..x.x..x..x.'),snare:P('....x..x....x.......x..x....x...'),hat:P('x.x.x.x.x.x.x.x.x.x.x.x.x.x.x.x.'),openhat:P('..............................x.'),perc:P('..x...x...x...x...x...x...x...x.'),bassRhythm:[0,6,8,14,16,22,24,30],density:.4},
  house:{label:'House / Afro house',region:'Europe / Global',bpm:122,scale:'dorian',swing:4,info:'Four on the floor, hats ouverts, accords hypnotiques, montée progressive.',kick:P('x...x...x...x...x...x...x...x...'),snare:P('....x.......x.......x.......x...'),hat:P('x.x.x.x.x.x.x.x.x.x.x.x.x.x.x.x.'),openhat:P('..x...x...x...x...x...x...x...x.'),perc:P('x..x..x.x..x..x.x..x..x.x..x..x.'),bassRhythm:[2,6,10,14,18,22,26,30],density:.34},
  lofi:{label:'Lo-fi',region:'Global / Japon',bpm:76,scale:'dorian',swing:16,info:'Swing lent, piano feutré, vinyle doux, drums poussiéreux mais propres.',kick:P('x......x..x.....x......x..x.....'),snare:P('....x.......x.......x.......x...'),hat:P('x...x...x...x...x...x...x...x...'),openhat:P('..............................x.'),perc:P('..x.......x...x...x.......x...x.'),bassRhythm:[0,10,16,26],density:.3},
  cinematic:{label:'Cinématique',region:'Global',bpm:84,scale:'harmonicMinor',swing:0,info:'Cordes, impacts doux, harmonie dramatique, respiration large.',kick:P('x...............x...............'),snare:P('................x...............'),hat:P('x.......x.......x.......x.......'),openhat:P('................................'),perc:P('....x...............x...........'),bassRhythm:[0,16],density:.24},
  kpop:{label:'K-pop',region:'Corée',bpm:118,scale:'major',swing:2,info:'Hooks brillants, changements d’énergie, mélodie précise et dansante.',kick:P('x.......x...x...x.......x...x...'),snare:P('....x.......x.......x.......x...'),hat:P('x.x.x.x.x.x.x.x.x.x.x.x.x.x.x.x.'),openhat:P('..............x...............x.'),perc:P('..x...x...x...x...x...x...x...x.'),bassRhythm:[0,6,8,14,16,22,24,30],density:.55},
  arabpop:{label:'Arab pop / Mahraganat',region:'Moyen-Orient',bpm:116,scale:'hijaz',swing:5,info:'Percussions orientales, gamme hijaz, énergie de rue et refrain immédiat.',kick:P('x..x....x..x....x..x....x..x....'),snare:P('....x..x....x.......x..x....x...'),hat:P('x.x.x.x.x.x.x.x.x.x.x.x.x.x.x.x.'),openhat:P('......x.......x.......x.......x.'),perc:P('x.x..x.x.x.x..x.x.x..x.x.x.x..x.'),bassRhythm:[0,6,8,14,16,22,24,30],density:.46},
  bollywood:{label:'Bollywood pop',region:'Asie du Sud',bpm:104,scale:'major',swing:5,info:'Percussions festives, mélodie chantante, accords lumineux, refrain large.',kick:P('x.......x.......x.......x.......'),snare:P('....x.......x.......x.......x...'),hat:P('x.x.x.x.x.x.x.x.x.x.x.x.x.x.x.x.'),openhat:P('......x.......x.......x.......x.'),perc:P('x..x.x..x..x.x..x..x.x..x..x.x..'),bassRhythm:[0,6,8,14,16,22,24,30],density:.52}
};

const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function seededRandom(seed){let s=(seed>>>0)||1;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
function defaultTrack(def){return{...defaultMix(),vol:def.id==='kick'?.9:def.group==='music'?.55:.7,pan:0,mute:false,solo:false,preset:def.presets[0],filter:72,reverb:def.group==='music'?28:10,delay:def.id==='melody'?18:4,pattern:Array(32).fill(0),notes:[]}}
export function newProject(opts={}){
  const genre=GENRES[opts.genre]?opts.genre:'afrobeat';
  const g=GENRES[genre];
  const p={title:opts.title||'Beat mondial sans titre',genre,region:opts.region||g.region,
    bpm:clamp(opts.bpm||g.bpm,50,200),key:clamp(opts.key??9,0,11),scale:opts.scale||g.scale,
    mood:opts.mood||'Énergique',progression:PROGRESSIONS[opts.progression]?opts.progression:'i-VII-VI-VII',
    energy:clamp(opts.energy??72,0,100),complexity:clamp(opts.complexity??55,0,100),
    swing:opts.swing??g.swing,humanize:opts.humanize??18,master:82,
    sections:[{name:'Intro',bars:2,intensity:45,muted:['drums','fx'],variation:'base',transition:'none',automation:{}},{name:'Couplet',bars:4,intensity:72,muted:['fx'],variation:'base',transition:'riser-fill',automation:{}},{name:'Refrain / Hook',bars:4,intensity:100,muted:[],variation:'hook',transition:'impact',automation:{}},{name:'Drop',bars:4,intensity:95,muted:[],variation:'drop',transition:'none',automation:{}},{name:'Outro',bars:2,intensity:40,muted:['drums'],variation:'base',transition:'none',automation:{}}],automation:[],transitions:[],sustainPedal:[{step:0,value:1},{step:16,value:0}],
    tracks:{}};
  TRACKS.forEach(d=>p.tracks[d.id]=defaultTrack(d));
  return normalizeProProject(applyMixPreset(p, opts.tradition));
}
function patternFromString(str,energy){return [...str].map((c,i)=>c==='x'?(i%8===0?1:.78+energy/500):0)}
function degreeNote(project,root,degree){const iv=SCALES[project.scale]||SCALES.minor;const oct=Math.floor(degree/iv.length);return root+oct*12+iv[((degree%iv.length)+iv.length)%iv.length]}
function chordNotes(project,root,degree){return[0,2,4].map(x=>degreeNote(project,root,degree+x))}
export function syncMelodicPatterns(project){TRACKS.filter(t=>t.type==='melodic').forEach(def=>{const tr=project.tracks[def.id];tr.pattern=Array(32).fill(0);(tr.notes||[]).forEach(n=>{if(n.step>=0&&n.step<32)tr.pattern[n.step]=Math.max(tr.pattern[n.step],n.vel||.8)})});return project}
export function generateBeat(project,seed=Date.now()){
  const g=GENRES[project.genre]||GENRES.afrobeat;const rnd=seededRandom(seed);
  const energy=project.energy/100,complex=project.complexity/100;
  ['kick','snare','hat','openhat','perc'].forEach(id=>{
    project.tracks[id].pattern=patternFromString(g[id],project.energy).map((v,i)=>{
      if(v&&rnd()<.08*complex&&id!=='snare')return 0;
      if(!v&&rnd()<complex*.05&&i%2===1)return .38;
      return v;});});
  project.tracks.fx.pattern=Array(32).fill(0);project.tracks.fx.pattern[0]=.55;project.tracks.fx.pattern[30]=.7;
  const prog=PROGRESSIONS[project.progression]||PROGRESSIONS['i-VII-VI-VII'];
  const rootBass=36+project.key,rootChord=60+project.key,rootMel=72+project.key;
  project.tracks.bass.notes=[];
  g.bassRhythm.forEach((step,i)=>{const bar=Math.floor(step/16);const deg=prog[bar%prog.length];
    const lift=(i%4===3&&rnd()<.45)?7:0;
    project.tracks.bass.notes.push({step,note:degreeNote(project,rootBass,deg)+lift,len:step%8===0?5:3,vel:+(0.82+rnd()*.18).toFixed(3)});});
  project.tracks.chords.notes=[];
  for(let bar=0;bar<2;bar++){const deg=prog[bar%prog.length];[0,8].forEach(off=>{
    chordNotes(project,rootChord,deg).forEach((note,k)=>project.tracks.chords.notes.push({step:bar*16+off,note:note+(k===2&&rnd()<.35?12:0),len:7,vel:+(0.48+rnd()*.18).toFixed(3)}));});}
  project.tracks.pad.notes=[];
  for(let bar=0;bar<2;bar++){const deg=prog[bar%prog.length];
    chordNotes(project,rootChord,deg).forEach(note=>project.tracks.pad.notes.push({step:bar*16,note,len:15,vel:.32}));}
  project.tracks.melody.notes=[];let lastDegree=7;
  const density=clamp(g.density*(.55+energy)*(.65+complex),.08,.82);
  for(let step=0;step<32;step++){
    if((step>=14&&step<=15)||step>=30)continue; // phrase rests: melody must breathe
    const strong=step%4===0;
    if(rnd()<density*(strong?1.25:.72)){
      lastDegree=clamp(lastDegree+[-2,-1,-1,0,1,1,2,3][Math.floor(rnd()*8)],0,13);
      project.tracks.melody.notes.push({step,note:degreeNote(project,rootMel,lastDegree),len:rnd()<.22?3:2,vel:+(0.55+rnd()*.35).toFixed(3)});}}
  return syncMelodicPatterns(project);
}
export function ensureProject(input){
  if(!input||typeof input!=='object')return generateBeat(newProject());
  const base=newProject(input);
  const p={...base,...input,tracks:{...base.tracks,...(input.tracks||{})}};
  TRACKS.forEach(d=>{p.tracks[d.id]={...defaultTrack(d),...(p.tracks[d.id]||{})}});
  if(!GENRES[p.genre])p.genre='afrobeat';
  if(!SCALES[p.scale])p.scale=GENRES[p.genre].scale;
  p.bpm=clamp(+p.bpm||GENRES[p.genre].bpm,50,200);p.key=clamp(+p.key||0,0,11);
  return normalizeProProject(p);
}
// --- MIDI export (format 1, multitrack) ---
function vlq(n){const bytes=[n&0x7f];n>>=7;while(n>0){bytes.unshift((n&0x7f)|0x80);n>>=7}return bytes}
function strBytes(s){return [...new TextEncoder().encode(s)]}
export function projectToMidi(project){
  const ppq=480, stepTicks=ppq/4;
  const drumNotes={kick:36,snare:38,hat:42,openhat:46,perc:70,fx:49};
  const channels={bass:1,chords:2,melody:3,pad:4};
  const tracks=[];
  // tempo track
  const mpq=Math.round(60000000/project.bpm);
  tracks.push([0x00,0xff,0x51,0x03,(mpq>>16)&255,(mpq>>8)&255,mpq&255,0x00,0xff,0x2f,0x00]);
  for(const def of TRACKS){
    const tr=project.tracks[def.id];const events=[];
    const push=(tick,bytes)=>events.push({tick,bytes});
    if(def.type==='drum'){
      (tr.pattern||[]).forEach((v,step)=>{if(v>0){const t=step*stepTicks;
        push(t,[0x99,drumNotes[def.id],Math.round(clamp(v,0,1)*127)]);
        push(t+stepTicks-10,[0x89,drumNotes[def.id],0]);}});
    }else{
      const ch=channels[def.id]??0;
      (tr.notes||[]).forEach(n=>{const t=Math.max(0,Math.round((n.step+(n.offset||0))*stepTicks));const dur=(n.len||2)*stepTicks-10;
        push(t,[0x90|ch,clamp(n.note,0,127),Math.round(clamp(n.vel||.8,0,1)*127)]);
        push(t+dur,[0x80|ch,clamp(n.note,0,127),0]);});
    }
    events.sort((a,b)=>a.tick-b.tick);
    const name=strBytes(def.name);
    const data=[0x00,0xff,0x03,...vlq(name.length),...name];
    if(def.type==='melodic'){(project.sustainPedal||[]).forEach(sp=>push(sp.step*stepTicks,[0xb0|(channels[def.id]??0),64,sp.value?127:0]))}
    let last=0;
    for(const e of events){data.push(...vlq(e.tick-last),...e.bytes);last=e.tick}
    data.push(0x00,0xff,0x2f,0x00);
    tracks.push(data);
  }
  const header=[0x4d,0x54,0x68,0x64,0,0,0,6,0,1,(tracks.length>>8)&255,tracks.length&255,(ppq>>8)&255,ppq&255];
  const body=[];
  for(const t of tracks){body.push(0x4d,0x54,0x72,0x6b,(t.length>>>24)&255,(t.length>>>16)&255,(t.length>>>8)&255,t.length&255,...t)}
  return Buffer.from([...header,...body]);
}
export function guidelines(args={}){
  const genre=args.genre&&GENRES[args.genre]?args.genre:null;
  const lines=[
    '# Beat Studio — contexte musical mondial',
    'Beat Studio ne contient pas d’IA fermée : les règles vivent dans l’outil, un agent externe le pilote via MCP.',
    'Workflow agent : get_beat_guidelines (intention/voiceSpace/hookType/genre/tradition/mood — direction artistique instrumentale d’abord) → create_beat_project → generate_beat → ajuster (set_genre/set_bpm/set_key/regenerate_track/edit_pattern/edit_piano_roll/mix_track) → export_midi / export_wav / export_mp3 / export_stems.',
    'Projet stateless : chaque outil reçoit et renvoie le projet JSON complet. Conserve-le et renvoie-le à l’appel suivant.',
    '',
    '## Règles qualité sonore (risque principal : son amateur / trop IA)',
    '- Drums en couches : transitoire + corps + queue, jamais un oscillateur nu.',
    '- 808/basse accordée à la tonalité, glide entre notes, saturation douce, harmonique de présence.',
    '- Vélocités variées, swing par genre, humanisation temporelle : aucun rendu robotique quantifié à 100 %.',
    '- Accords en voicings ouverts, mélodie avec silences de phrase (respiration), question/réponse.',
    '- Ducking type sidechain sous le kick, reverb/delay synchronisés au tempo, filtre/EQ par piste.',
    '- Master/export : WAV 44,1 kHz 16 bits par défaut, LUFS intégré et true peak mesurés dans le navigateur (approximation BS.1770, pondération K + gating, TP 4x), gain vers la cible streaming du mixPreset (apply_mix_preset avant export) avec limiteur lookahead au plafond dBTP, valeurs mesurées affichées. MP3 aperçu 320 kbps automatique sur le même master (export_mp3). Stems WAV 44,1 kHz sans normalisation loudness, niveaux relatifs préservés.',
    '- Espace : un beat pro laisse de l’air pour la voix ; densité mélodique maîtrisée selon le genre.',
    '',
    '## Structure',
    '- Intro (énergie basse, drums souvent coupés) → Couplet → Refrain/Hook (énergie max) → Drop → Outro.',
    '- Le hook doit être reconnaissable en 2 secondes : motif mélodique ou rythmique signature.',
    '- Variation toutes les 2 mesures : fill, coupure, ajout/retrait d’une piste.'
  ];
  lines.push(...artDirectionLines(args));
  lines.push('','## Genres et codes régionaux');
  for(const [id,g] of Object.entries(GENRES)){
    if(genre&&id!==genre)continue;
    lines.push(`- ${id} (${g.label}, ${g.region}) : BPM ~${g.bpm}, gamme ${g.scale}, swing ${g.swing} %. ${g.info}`);
  }
  if(args.region)lines.push('',`Région demandée : ${args.region}. Respecte les codes locaux sans cliché : un genre régional n’est pas un costume, c’est un groove, des instruments et une structure.`);
  if(args.mood)lines.push(`Ambiance demandée : ${args.mood}. Traduis-la en tonalité/gamme (mineur = sombre/émotion, majeur = lumineux), densité mélodique et choix de presets.`);
  if(args.tradition)lines.push(`Tradition demandée : ${args.tradition}. Applique ses codes ci-dessous, sans imiter un producteur, une mélodie, un sample ou une signature.`);
  lines.push(...traditionLines(args));
  lines.push(...mixPresetLines(args));
  lines.push(...sampleBankLines(args));
  lines.push(...instrumentLines());
  lines.push(...creativeGuidelines());
  lines.push('','## Licences','Ne jamais copier une mélodie, un sample ou un beat existant. Générer des patterns originaux à partir des règles de genre et de tradition. Samples futurs : uniquement libres de droits vérifiés (master + composition).');
  return lines.join('\n');
}
