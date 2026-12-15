// Mix/master presets per producer tradition (research 2026-12-15, 57 cited sources
// in workspace research). Starting points, not measurements on commercial masters.
// Levels = dB offsets vs the tradition anchor. Streaming TP -2 dBTP for loud
// genres (Spotify rule: normalization -14 LUFS, TP <-1, <-2 if master >-14 LUFS).
export const MIX_PRESETS = {
  us_trap:{anchor:'808',levels:{kick:-1,snare:-4,hat:-10,openhat:-12,perc:-13,bass:0,chords:-11,melody:-9,pad:-14,fx:-12},eq:'808 harmonique 150-400 Hz pour téléphone, voix centre 2-5 kHz dégagé, hats brillants 10 kHz+',reverb:{send:.12,decay:1.4},delay:{send:.10,sync:'1/4.'},sidechain:{from:'kick',to:'bass',grDb:'2-4',releaseMs:'50-120'},width:'100-115%',subMonoHz:110,lufsStreaming:'-10 à -8.5',tpStreaming:-2,lufsClub:'-8 à -7',tpClub:-1,confidence:'high'},
  drill_uk_ny:{anchor:'808 slide',levels:{kick:-3,snare:-5,hat:-11,openhat:-14,perc:-13,bass:0,chords:-12,melody:-10,pad:-15,fx:-12},eq:'Kick court, un seul propriétaire du grave, médiums sombres contrôlés 300-600 Hz',reverb:{send:.10,decay:1.1},delay:{send:.08,sync:'1/4'},sidechain:{from:'kick',to:'bass',grDb:'3-6',releaseMs:'40-120'},width:'110-130%',subMonoHz:130,lufsStreaming:'-10 à -9',tpStreaming:-2,lufsClub:'-8.5 à -7.5',tpClub:-1,confidence:'high'},
  chicago_drill:{anchor:'kick',levels:{kick:0,snare:-3,hat:-10,openhat:-13,perc:-12,bass:-1,chords:-11,melody:-9,pad:-14,fx:-12},eq:'Snare lourde, grave profond mono, piano sombre sans boue 250 Hz',reverb:{send:.12,decay:1.3},delay:{send:.08,sync:'1/4'},sidechain:{from:'kick',to:'bass',grDb:'2-4',releaseMs:'80-150'},width:'95-110%',subMonoHz:110,lufsStreaming:'-10.5 à -9',tpStreaming:-2,lufsClub:'-9 à -8',tpClub:-1,confidence:'medium'},
  boom_bap_soul:{anchor:'kick',levels:{kick:0,snare:-2,hat:-11,openhat:-13,perc:-12,bass:-4,chords:-6,melody:-7,pad:-11,fx:-14},eq:'Punch kick 80-100 Hz, chaleur médium, grit dosé, pas de loudness écrasée',reverb:{send:.14,decay:1.2},delay:{send:.06,sync:'1/4'},sidechain:{from:'none',to:'bus',grDb:'glue 3:1',releaseMs:'auto'},width:'80-100%',subMonoHz:90,lufsStreaming:'-13 à -11',tpStreaming:-1,lufsClub:'-11 à -10',tpClub:-1,confidence:'high'},
  rnb_neo_soul:{anchor:'voix (référence)',levels:{kick:-5,snare:-7,hat:-13,openhat:-15,perc:-12,bass:-4,chords:-8,melody:-9,pad:-10,fx:-15},eq:'Air 12 kHz+, harmonies larges, basse ronde sans masquer 200-400 Hz voix',reverb:{send:.22,decay:2.0},delay:{send:.14,sync:'1/4.'},sidechain:{from:'kick+voix',to:'bass+reverb',grDb:'2-4',releaseMs:'100-200'},width:'110-125%',subMonoHz:100,lufsStreaming:'-12 à -10.5',tpStreaming:-1.5,lufsClub:'-10 à -9',tpClub:-1,confidence:'high'},
  pop_global:{anchor:'voix (référence)',levels:{kick:-4,snare:-5,hat:-11,openhat:-12,perc:-11,bass:-5,chords:-9,melody:-8,pad:-11,fx:-10},eq:'Brillant, centre grave mono, largeur aiguë, hook devant',reverb:{send:.16,decay:1.6},delay:{send:.12,sync:'1/4'},sidechain:{from:'voix',to:'pads',grDb:'1-3',releaseMs:'80-150'},width:'115-135%',subMonoHz:110,lufsStreaming:'-10 à -8',tpStreaming:-2,lufsClub:'-8 à -7',tpClub:-1,confidence:'high'},
  uk_grime_garage:{anchor:'kick',levels:{kick:0,snare:-3,hat:-10,openhat:-11,perc:-11,bass:-2,chords:-10,melody:-8,pad:-13,fx:-11},eq:'Sub carré propre, stabs secs, transitoires nets, espace MC',reverb:{send:.08,decay:.9},delay:{send:.10,sync:'1/8.'},sidechain:{from:'minimal',to:'bass',grDb:'0-2',releaseMs:'50-100'},width:'90-125%',subMonoHz:135,lufsStreaming:'-10 à -8',tpStreaming:-2,lufsClub:'-8 à -7',tpClub:-1,confidence:'medium'},
  france_rap:{anchor:'voix/808',levels:{kick:-2,snare:-5,hat:-11,openhat:-13,perc:-13,bass:0,chords:-11,melody:-10,pad:-14,fx:-12},eq:'Voix FR devant, médiums dégagés, 808 présente sans écraser diction',reverb:{send:.12,decay:1.4},delay:{send:.10,sync:'1/4.'},sidechain:{from:'kick+voix',to:'bass',grDb:'3-5 / voix 1-2',releaseMs:'60-120'},width:'105-120%',subMonoHz:110,lufsStreaming:'-11 à -9.5',tpStreaming:-2,lufsClub:'-9.5 à -8.5',tpClub:-1,confidence:'medium'},
  dancehall_riddim:{anchor:'kick',levels:{kick:0,snare:-4,hat:-10,openhat:-12,perc:-10,bass:-2,chords:-10,melody:-9,pad:-13,fx:-11},eq:'Rim sec, basse mélodique courte, dialogue kick/basse',reverb:{send:.12,decay:1.2},delay:{send:.14,sync:'1/4.'},sidechain:{from:'kick',to:'bass',grDb:'2-3',releaseMs:'60-120'},width:'100-115%',subMonoHz:100,lufsStreaming:'-11 à -9.5',tpStreaming:-2,lufsClub:'-9 à -7.5',tpClub:-1,confidence:'medium'},
  konpa_gouyad:{anchor:'voix (référence)',levels:{kick:-5,snare:-7,hat:-12,openhat:-13,perc:-9,bass:-4,chords:-9,melody:-8,pad:-11,fx:-14},eq:'Basse ronde, guitares rythmiques L/R, voix claire, chaleur sans boue',reverb:{send:.18,decay:1.8},delay:{send:.08,sync:'1/4'},sidechain:{from:'kick',to:'bass',grDb:'1-2',releaseMs:'120-250'},width:'110-125%',subMonoHz:90,lufsStreaming:'-12 à -10.5',tpStreaming:-1.5,lufsClub:'-10 à -9',tpClub:-1,confidence:'medium-low (extrapolé, valider sur références)'},
  afrobeats:{anchor:'voix (référence)',levels:{kick:-4,snare:-6,hat:-11,openhat:-12,perc:-9,bass:-3,chords:-9,melody:-8,pad:-11,fx:-12},eq:'Percussions larges, médiums voix libres, grave mono',reverb:{send:.16,decay:1.6},delay:{send:.10,sync:'1/4.'},sidechain:{from:'kick',to:'bass',grDb:'2-4',releaseMs:'80-150'},width:'110-130%',subMonoHz:100,lufsStreaming:'-11 à -10',tpStreaming:-2,lufsClub:'-9 à -7.5',tpClub:-1,confidence:'medium'},
  amapiano:{anchor:'log drum',levels:{kick:-4,snare:-7,hat:-11,openhat:-12,perc:-9,bass:-1,chords:-8,melody:-9,pad:-10,fx:-12},eq:'Log drum présent sans écraser, air club, piano jazzy large',reverb:{send:.20,decay:2.2},delay:{send:.10,sync:'1/4'},sidechain:{from:'kick',to:'bass',grDb:'1-3 max',releaseMs:'100-200'},width:'120-140% (top)',subMonoHz:135,lufsStreaming:'-12 à -10',tpStreaming:-1.5,lufsClub:'-9 à -7',tpClub:-1,confidence:'medium'},
  reggaeton_dembow:{anchor:'kick',levels:{kick:0,snare:-3,hat:-10,openhat:-12,perc:-10,bass:-2,chords:-10,melody:-9,pad:-13,fx:-11},eq:'Kick/snare dembow devant, voix centre, grave mono',reverb:{send:.12,decay:1.3},delay:{send:.10,sync:'1/4'},sidechain:{from:'kick',to:'bass',grDb:'3-5',releaseMs:'50-100'},width:'110-125%',subMonoHz:100,lufsStreaming:'-10 à -9',tpStreaming:-2,lufsClub:'-8.5 à -7.5',tpClub:-1,confidence:'high'},
  europe_house_techno:{anchor:'kick',levels:{kick:0,snare:-6,hat:-10,openhat:-9,perc:-10,bass:-2,chords:-9,melody:-9,pad:-10,fx:-9},eq:'Mono grave, hats ouverts hypnotiques, tests mono/téléphone',reverb:{send:.18,decay:2.0},delay:{send:.12,sync:'1/4.'},sidechain:{from:'kick',to:'bass+pads',grDb:'3-8',releaseMs:'80-150'},width:'100-135%',subMonoHz:135,lufsStreaming:'-11 à -9',tpStreaming:-2,lufsClub:'-9 à -7',tpClub:-1,confidence:'high'},
  kpop_jpop:{anchor:'voix (référence)',levels:{kick:-5,snare:-6,hat:-11,openhat:-12,perc:-10,bass:-5,chords:-8,melody:-7,pad:-9,fx:-9},eq:'Stacks larges, brillance contrôlée, centre grave mono',reverb:{send:.18,decay:1.8},delay:{send:.14,sync:'1/4'},sidechain:{from:'voix',to:'synths',grDb:'1-3',releaseMs:'80-150'},width:'125-145%',subMonoHz:125,lufsStreaming:'-10 à -8',tpStreaming:-2,lufsClub:'-8 à -7',tpClub:-1,confidence:'medium'},
  bollywood_filmi:{anchor:'voix (référence)',levels:{kick:-5,snare:-7,hat:-12,openhat:-13,perc:-6,bass:-5,chords:-9,melody:-7,pad:-9,fx:-12},eq:'Voix au-dessus, dholak/tabla nets, cordes larges, grave contrôlé',reverb:{send:.22,decay:2.4},delay:{send:.10,sync:'1/4.'},sidechain:{from:'voix',to:'cordes',grDb:'1-2',releaseMs:'100-200'},width:'115-135%',subMonoHz:90,lufsStreaming:'-11 à -9.5',tpStreaming:-2,lufsClub:'-9.5 à -8.5',tpClub:-1,confidence:'medium-low (extrapolé)'},
  mahraganat_arab:{anchor:'voix autotune (référence)',levels:{kick:-2,snare:-5,hat:-10,openhat:-12,perc:-8,bass:-3,chords:-9,melody:-8,pad:-11,fx:-10},eq:'Devant et compressé (mahraganat) ou air/cordes (arab pop), percussions orientales nettes',reverb:{send:.14,decay:1.5},delay:{send:.12,sync:'1/4'},sidechain:{from:'kick',to:'bass',grDb:'3-6',releaseMs:'40-90'},width:'115-135%',subMonoHz:110,lufsStreaming:'-10 à -8.5',tpStreaming:-2,lufsClub:'-8.5 à -7',tpClub:-1,confidence:'medium-low (extrapolé)'},
  cinematic_trailer:{anchor:'solo',levels:{kick:-6,snare:-9,hat:-15,openhat:-16,perc:-8,bass:-5,chords:-6,melody:0,pad:-6,fx:-4},eq:'Dynamique préservée, placement orchestre, impacts crêtes contrôlées',reverb:{send:.30,decay:3.5},delay:{send:.06,sync:'1/2'},sidechain:{from:'none',to:'none',grDb:'aucun pumping',releaseMs:'-'},width:'placement orchestre',subMonoHz:90,lufsStreaming:'album -16 à -14 / trailer -12 à -11',tpStreaming:-1,lufsClub:'n/a',tpClub:-1,confidence:'high'},
  lofi_chill:{anchor:'keys',levels:{kick:-4,snare:-5,hat:-12,openhat:-14,perc:-13,bass:-4,chords:0,melody:-3,pad:-8,fx:-16},eq:'Nettoyage 200-500 Hz, vinyle -20/-25 dB sous, chaleur sans boue',reverb:{send:.16,decay:1.6},delay:{send:.08,sync:'1/4.'},sidechain:{from:'kick',to:'bass',grDb:'1-3 ou aucun',releaseMs:'100-200'},width:'80-100%',subMonoHz:80,lufsStreaming:'-14.5 à -12',tpStreaming:-1,lufsClub:'n/a',tpClub:-1,confidence:'high'}
};

export const GENRE_DEFAULT_TRADITION = {
  trap:'us_trap',drill:'drill_uk_ny',boombap:'boom_bap_soul',rnb:'rnb_neo_soul',
  pop:'pop_global',konpa:'konpa_gouyad',dancehall:'dancehall_riddim',afrobeat:'afrobeats',
  amapiano:'amapiano',reggaeton:'reggaeton_dembow',house:'europe_house_techno',
  lofi:'lofi_chill',cinematic:'cinematic_trailer',kpop:'kpop_jpop',
  arabpop:'mahraganat_arab',bollywood:'bollywood_filmi'
};

const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
// Apply a tradition mix preset to project tracks (vol/pan/filter/reverb/delay)
// and stamp project.mixPreset so agents/exports know the target.
export function applyMixPreset(project, traditionId){
  const id = traditionId && MIX_PRESETS[traditionId] ? traditionId
    : GENRE_DEFAULT_TRADITION[project.genre] || 'pop_global';
  const preset = MIX_PRESETS[id];
  for(const [track,db] of Object.entries(preset.levels)){
    const tr = project.tracks?.[track]; if(!tr) continue;
    tr.vol = +clamp(0.9*Math.pow(10,db/20),0.05,1).toFixed(3);
    tr.reverb = Math.round(clamp(preset.reverb.send*100*(track==='kick'||track==='bass'?0.25:1),0,60));
    tr.delay = Math.round(clamp(preset.delay.send*100*(track==='melody'||track==='snare'?1:0.4),0,50));
    if(track==='bass'||track==='kick') tr.pan = 0; // sub mono owner stays centred
  }
  project.tradition = id;
  project.mixPreset = {tradition:id,anchor:preset.anchor,eq:preset.eq,
    sidechain:preset.sidechain,width:preset.width,subMonoHz:preset.subMonoHz,
    lufsStreaming:preset.lufsStreaming,tpStreaming:preset.tpStreaming,
    lufsClub:preset.lufsClub,tpClub:preset.tpClub,confidence:preset.confidence,
    note:'Preset de départ recherche 2026-12-15 ; double export streaming/club, pré-master -6 dBFS de crête.'};
  return project;
}

export function mixPresetsFor(args={}){
  const all = Object.entries(MIX_PRESETS).map(([id,p])=>({id,...p}));
  if(args.tradition){
    const key=String(args.tradition).toLowerCase().replace(/[\s-]+/g,'_');
    const hit=all.filter(p=>p.id===key||p.id.includes(key));
    if(hit.length)return hit;
  }
  if(args.genre && GENRE_DEFAULT_TRADITION[args.genre])
    return all.filter(p=>p.id===GENRE_DEFAULT_TRADITION[args.genre]);
  return all;
}

export function mixPresetLines(args={}){
  const list = mixPresetsFor(args);
  const lines=['','## Presets de mix par tradition (points de départ, double export streaming/club)'];
  for(const p of list){
    lines.push(`- ${p.id} : ancre ${p.anchor} ; niveaux dB ${JSON.stringify(p.levels)} ; EQ ${p.eq} ; reverb send ${p.reverb.send} decay ${p.reverb.decay}s ; delay ${p.delay.sync} ; sidechain ${p.sidechain.from}→${p.sidechain.to} ${p.sidechain.grDb} dB rel ${p.sidechain.releaseMs} ms ; largeur ${p.width} ; sub mono <${p.subMonoHz} Hz ; streaming ${p.lufsStreaming} LUFS / ${p.tpStreaming} dBTP ; club ${p.lufsClub} LUFS / ${p.tpClub} dBTP ; confiance ${p.confidence}.`);
  }
  lines.push('Conventions : pré-master -6 dBFS de crête, un seul propriétaire du sub 30-60 Hz, reverb/delay en sends filtrés synchronisés, apply_mix_preset applique niveaux/reverb/delay au projet.');
  return lines;
}
