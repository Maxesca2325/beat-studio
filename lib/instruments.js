// Beat Studio hosted instrument / drum / loop registry.
// Only original Beat Studio synthesis renders or verified CC0/CC-BY sources may
// be hosted. Remote entries are loader metadata with provenance; the browser
// tries the hosted sample first and falls back to layered synthesis, so a
// missing/blocked file never breaks playback. Never add local-only packs here.
export const INSTRUMENTS = [
  {id:'piano_salamander_lite',name:'Piano concert lite',track:'chords',kind:'multisample',licence:'CC BY',attribution:'Salamander Grand Piano V3 — Alexander Holm',source:'https://sfzinstruments.github.io/pianos/salamander/',hosting:'remote-verified-licence',zones:[36,48,60,72,84].map(note=>({note,vel:[.45,.8,1],url:null})),fallback:'sample-layered-synth',notes:'Zones declared for loader; audio files are not redistributed until a lightweight verified subset is curated with credit page.'},
  {id:'ep_greg_sullivan_lite',name:'Piano électrique lite',track:'chords',kind:'multisample',licence:'CC BY',attribution:'Greg Sullivan electric pianos',source:'https://sfzinstruments.github.io/',hosting:'remote-verified-licence',zones:[48,60,72].map(note=>({note,vel:[.5,.85],url:null})),fallback:'sample-layered-synth',notes:'Wurlitzer/CP80 family; credit required.'},
  {id:'strings_vsco2_lite',name:'Cordes VSCO lite',track:'pad',kind:'multisample',licence:'CC0',attribution:'non requise',source:'https://versilian-studios.com/vsco-community/',hosting:'remote-verified-licence',zones:[48,60,72].map(note=>({note,vel:[.5,.85],url:null})),fallback:'sample-layered-synth',notes:'CC0 orchestral source; lightweight subset curation pending.'},
  {id:'guitar_karoryfer_lite',name:'Guitare Karoryfer lite',track:'chords',kind:'multisample',licence:'CC0 (releases >= 2022-11-04)',attribution:'non requise',source:'https://shop.karoryfer.com/pages/free-samples',hosting:'remote-verified-licence',zones:[48,60,72].map(note=>({note,vel:[.5,.85],url:null})),fallback:'sample-layered-synth',notes:'Verify release date per pack before hosting files.'},
  {id:'world_vcsl_lite',name:'Monde VCSL lite',track:'melody',kind:'multisample',licence:'CC0',attribution:'non requise',source:'https://versilian-studios.com/vcsl/',hosting:'remote-verified-licence',zones:[60,72,84].map(note=>({note,vel:[.5,.85],url:null})),fallback:'sample-layered-synth',notes:'Kalimba/mbira/balafon/darbuka/sax family.'},
  {id:'synth_bass_808_original',name:'808 originale Beat Studio',track:'bass',kind:'sample-layered-synth',licence:'Original Beat Studio',attribution:'non requise',source:'https://beat-studio-ruddy.vercel.app/',hosting:'hosted-synthesis',zones:[24,36,48].map(note=>({note,vel:[.6,1],url:null})),fallback:'sample-layered-synth',notes:'Tuned sine + harmonic + saturation + glide, generated in browser.'}
];
export const DRUM_KITS = [
  {id:'kit_studio_original',name:'Kit studio original',licence:'Original Beat Studio',hosting:'hosted-synthesis',source:'https://beat-studio-ruddy.vercel.app/',layers:{kick:['transient','body','tail'],snare:['noise','body','clap-layer'],hat:['metal','air'],openhat:['metal-long'],perc:['shaker','tone'],fx:['impact','air']},fallback:'layered-synthesis'},
  {id:'kit_acoustic_virtuosity',name:'Kit acoustique Virtuosity',licence:'CC0',hosting:'remote-verified-licence',source:'https://versilian-studios.com/virtuosity-drums/',layers:{kick:['acoustic'],snare:['acoustic'],hat:['acoustic'],perc:['acoustic']},fallback:'layered-synthesis',notes:'CC0 source; file subset curation pending.'},
  {id:'kit_808_cc0_curated',name:'808 CC0 curée',licence:'CC0 fichier par fichier',hosting:'curation-required',source:'https://freesound.org/',layers:{bass:['808'],kick:['808-kick']},fallback:'layered-synthesis',notes:'Only manually verified CC0 files may move to hosted.'}
];
export const LOOPS = [
  {id:'loop_konpa_guitar_original',name:'Boucle guitare konpa originale',genre:'konpa',bpm:104,key:'A major',bars:2,licence:'Original Beat Studio',hosting:'generated-pattern',source:'Beat Studio generator',provenance:'Pattern original généré par règles konpa, aucun sample tiers.'},
  {id:'loop_afro_perc_original',name:'Boucle percussions afro originale',genre:'afrobeat',bpm:108,key:'A dorian',bars:2,licence:'Original Beat Studio',hosting:'generated-pattern',source:'Beat Studio generator',provenance:'Pattern original généré par règles afrobeat.'},
  {id:'loop_lofi_piano_original',name:'Boucle piano lo-fi originale',genre:'lofi',bpm:76,key:'A dorian',bars:2,licence:'Original Beat Studio',hosting:'generated-pattern',source:'Beat Studio generator',provenance:'Accords originaux générés, aucun sample tiers.'},
  {id:'loop_cc0_curated_slot',name:'Emplacement loops CC0 curées',genre:'multi',bpm:null,key:null,bars:2,licence:'CC0 fichier par fichier',hosting:'curation-required',source:'https://api.openverse.org/v1/audio/',provenance:'Chaque loop hébergée doit stocker source, licence, date de vérification et crédit si CC BY.'}
];
export const PROVENANCE_RULES = [
  'Hébergé seulement si CC0/domaine public vérifié fichier par fichier, CC BY avec crédit stocké, ou synthèse/pattern original Beat Studio.',
  'Royalty-free commercial ne suffit pas : Splice, Cymatics, Looperman, LABS et packs similaires restent local-only, jamais redistribués.',
  'Chaque fichier hébergé doit avoir source, URL, licence, attribution, date de vérification, traditions et hash.',
  'Le loader essaie le sample hébergé, puis retombe sur la synthèse en couches : aucun silence si un fichier manque.'
];
export function instrumentsFor(args={}){let list=INSTRUMENTS;if(args.track)list=list.filter(i=>i.track===args.track);if(args.kind)list=list.filter(i=>i.kind.includes(args.kind));return{instruments:list,provenanceRules:PROVENANCE_RULES}}
export function drumKitsFor(){return{kits:DRUM_KITS,provenanceRules:PROVENANCE_RULES}}
export function loopsFor(args={}){let list=LOOPS;if(args.genre)list=list.filter(l=>l.genre===args.genre||l.genre==='multi');return{loops:list,provenanceRules:PROVENANCE_RULES}}
export function instrumentLines(){return['','## Instruments / drums / loops hébergés légalement',...PROVENANCE_RULES.map(r=>'- '+r),...INSTRUMENTS.map(i=>`- Instrument ${i.id} (${i.name}) piste ${i.track}, ${i.licence}, hébergement ${i.hosting}, fallback ${i.fallback}, source ${i.source}`),...DRUM_KITS.map(k=>`- Kit ${k.id} (${k.name}) ${k.licence}, hébergement ${k.hosting}`),...LOOPS.map(l=>`- Loop ${l.id} (${l.name}) ${l.licence}, hébergement ${l.hosting}, provenance ${l.provenance}`)]}
