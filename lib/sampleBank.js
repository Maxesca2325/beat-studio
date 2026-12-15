// Verified royalty-free sample-bank registry for Beat Studio (research 2026-12-15).
// KEY RULE: "royalty-free for commercial music" != right to host/redistribute raw
// WAVs. Only CC0/public-domain (and CC BY with stored credit) are hostable in a
// library served to users. Everything else = local production only, or excluded.
// Status: metadata-only. No audio files are hosted yet (see hostingPlan below):
// hosting needs per-file licence verification + storage (Supabase deferred by
// Maxime) + a provenance register. Never download/host copyrighted samples.
export const SAMPLE_BANK = [
  {id:'versilian_vcsl',source:'Versilian VCSL',url:'https://versilian-studios.com/vcsl/',licence:'CC0',commercial:true,attribution:'non requise',hosting:'hostable',categories:['piano','percussion-monde','kalimba','mbira','balafon','darbuka','sax','fm'],traditions:['konpa_gouyad','afrobeats','bollywood_filmi','mahraganat_arab','cinematic_trailer','rnb_neo_soul'],api:null,notes:'Socle hébergeable monde/orchestral.'},
  {id:'vsco2_ce',source:'VSCO 2 Community Edition',url:'https://versilian-studios.com/vsco-community/',licence:'CC0',commercial:true,attribution:'non requise',hosting:'hostable',categories:['cordes','cuivres','bois','harpe','piano-upright'],traditions:['cinematic_trailer','bollywood_filmi','pop_global','kpop_jpop'],api:null,notes:'~3 Go WAV/SFZ ; référence cordes/cuivres légale.'},
  {id:'virtuosity_drums',source:'Versilian Virtuosity Drums',url:'https://versilian-studios.com/virtuosity-drums/',licence:'CC0',commercial:true,attribution:'non requise',hosting:'hostable',categories:['drums-acoustiques','percussion'],traditions:['boom_bap_soul','rnb_neo_soul','konpa_gouyad','afrobeats'],api:null,notes:'Kit acoustique hébergeable.'},
  {id:'karoryfer_free',source:'Karoryfer Samples (free, releases >= 2022-11-04)',url:'https://shop.karoryfer.com/pages/free-samples',licence:'CC0 (releases récentes uniquement)',commercial:true,attribution:'non requise',hosting:'hostable',categories:['guitare','violoncelle','sax','basse','piano','drums-ghana'],traditions:['afrobeats','konpa_gouyad','rnb_neo_soul','dancehall_riddim'],api:null,notes:'Releases anciennes = CC BY/GPL : vérifier la date de chaque pack.'},
  {id:'freepats',source:'FreePats',url:'https://freepats.zenvoid.org/',licence:'majorité CC0 (par instrument)',commercial:true,attribution:'selon instrument',hosting:'hostable-verifier',categories:['guitare-classique','piano-fm','ethnique'],traditions:['bollywood_filmi','mahraganat_arab','lofi_chill'],api:null,notes:'Vérifier licence instrument par instrument.'},
  {id:'salamander_piano',source:'Salamander Grand Piano V3 (Alexander Holm)',url:'https://sfzinstruments.github.io/pianos/salamander/',licence:'CC BY',commercial:true,attribution:'requise, stocker le crédit',hosting:'hostable-avec-credit',categories:['piano'],traditions:['drill_uk_ny','rnb_neo_soul','cinematic_trailer','lofi_chill'],api:null,notes:'Meilleur piano hébergeable ; page crédits obligatoire.'},
  {id:'greg_sullivan_ep',source:'Greg Sullivan electric pianos (Wurlitzer/CP80/Pianet)',url:'https://sfzinstruments.github.io/',licence:'CC BY',commercial:true,attribution:'requise',hosting:'hostable-avec-credit',categories:['piano-electrique'],traditions:['rnb_neo_soul','boom_bap_soul','lofi_chill'],api:null,notes:'Pas de vrai Rhodes CC0 hébergeable (jRhodes = NC redistribution).'},
  {id:'freesound_cc0',source:'Freesound (filtré CC0 uniquement)',url:'https://freesound.org/',licence:'CC0 fichier par fichier',commercial:true,attribution:'non requise en CC0',hosting:'hostable-verifier',categories:['one-shots','808','percussion','fx','vocaux'],traditions:['us_trap','drill_uk_ny','france_rap','dancehall_riddim','reggaeton_dembow','europe_house_techno'],api:'APIv2 gratuite NON-commerciale seulement ; accord écrit requis en produit commercial',notes:'Curation manuelle, registre de provenance par fichier. Exclure CC BY-NC et Sampling+.'},
  {id:'openverse_cc0',source:'Openverse audio (license=cc0)',url:'https://api.openverse.org/v1/audio/',licence:'CC0 à confirmer à la source',commercial:true,attribution:'selon source',hosting:'hostable-verifier',categories:['one-shots','loops','fx'],traditions:['us_trap','pop_global','lofi_chill'],api:'Oui, sans clé (limites) ; Openverse ne vérifie pas les licences',notes:'Seule API branchable proprement ; confirmer chaque licence à la source.'},
  {id:'internet_archive_cc0',source:'Internet Archive (items CC0/PD explicites)',url:'https://archive.org/',licence:'CC0/PD item par item',commercial:true,attribution:'selon item',hosting:'hostable-verifier',categories:['drums','vinyle','fx','ethnique'],traditions:['boom_bap_soul','lofi_chill','cinematic_trailer'],api:'Advanced Search / Metadata oui',notes:'Sans licence explicite = exclu. Infos uploadeur non garanties.'},
  {id:'splice',source:'Splice Sounds',url:'https://splice.com/sounds',licence:'Royalty-free payant, non-exclusif',commercial:true,attribution:'non',hosting:'local-only',categories:['drums','808','loops','melodique'],traditions:['us_trap','drill_uk_ny','pop_global','france_rap'],api:null,notes:'Redistribution brute interdite, pas d’entraînement IA, licence perpétuelle sur téléchargés. Beats rendus/vendus uniquement.'},
  {id:'looperman',source:'Looperman',url:'https://www.looperman.com/',licence:'Royalty-free inscrits (loops)',commercial:true,attribution:'selon loop',hosting:'local-only',categories:['loops','melodique'],traditions:['us_trap','rnb_neo_soul','pop_global'],api:null,notes:'Acapellas non-commerciaux par défaut ; droits non vérifiés par la plateforme.'},
  {id:'cymatics_ghosthack_blackoctopus',source:'Cymatics / Ghosthack / Black Octopus (free packs)',url:'https://cymatics.fm/',licence:'Royalty-free free packs',commercial:true,attribution:'non',hosting:'local-only',categories:['drums','808','fx','melodique'],traditions:['us_trap','drill_uk_ny','europe_house_techno'],api:null,notes:'Production locale uniquement, redistribution brute interdite.'},
  {id:'spitfire_labs_bbc_discover',source:'Spitfire LABS / BBC SO Discover',url:'https://www.spitfireaudio.com/',licence:'Royalty-free musique finale (EULA)',commercial:true,attribution:'non',hosting:'local-only',categories:['orchestre','piano','pads'],traditions:['cinematic_trailer','pop_global'],api:null,notes:'Création de bibliothèque interdite ; LABS sunset 2026-10-31 vers Splice INSTRUMENT.'},
  {id:'pianobook_decent',source:'Pianobook / Decent Sampler libraries',url:'https://www.pianobook.co.uk/',licence:'Par pack',commercial:true,attribution:'selon pack',hosting:'local-only',categories:['piano','instruments'],traditions:['lofi_chill','cinematic_trailer'],api:null,notes:'Redistribution interdite, copyright non garanti par pack.'},
  {id:'bbc_sound_effects',source:'BBC Sound Effects (RemArc)',url:'https://sound-effects.bbceffect.co.uk/',licence:'RemArc personnel/éducation/recherche',commercial:false,attribution:'crédit BBC',hosting:'excluded',categories:['fx'],traditions:[],api:null,notes:'Exclu en commercial ; commercial via Pro Sound Effects payant.'},
  {id:'philharmonia',source:'Philharmonia Orchestra samples',url:'https://philharmonia.co.uk/resources/sound-samples/',licence:'Commercial OK, jamais « as is »/sampler',commercial:true,attribution:'selon termes',hosting:'local-only',categories:['orchestre'],traditions:['cinematic_trailer'],api:null,notes:'Pas en bibliothèque web.'},
  {id:'maison_808_drums',source:'Synthèse maison Beat Studio (808/drums générés)',url:'https://beat-studio-ruddy.vercel.app/',licence:'Original Beat Studio',commercial:true,attribution:'non',hosting:'hostable',categories:['808','kick','snare','hats'],traditions:['us_trap','drill_uk_ny','chicago_drill','france_rap','reggaeton_dembow','amapiano'],api:null,notes:'808 hébergeables = synthèse maison ou Freesound CC0 vérifié ; aucun pack commercial redistribué.'}
];

export const SAMPLE_HOSTING_PLAN = {
  status:'metadata-only',
  why:'Aucun fichier audio hébergé pour l’instant : (1) seuls CC0/PD et CC BY avec crédit sont redistribuables, vérification fichier par fichier requise ; (2) stockage serveur pas encore connecté (Supabase reporté par Maxime le 2026-12-15) ; (3) registre de provenance (source, licence, date, crédit) à créer avant tout hébergement.',
  steps:[
    '1. Socle CC0 : VCSL + VSCO 2 CE + Virtuosity Drums + Karoryfer récent, sélection par tradition.',
    '2. CC BY avec page crédits : Salamander piano, Greg Sullivan EP, epic-choir.',
    '3. Freesound/Openverse CC0 curés manuellement, un registre de provenance par fichier.',
    '4. 808/drums trap-drill : synthèse maison Beat Studio (déjà en place) ou CC0 vérifié.',
    '5. Hébergement quand Supabase/storage décidé par Maxime ; jamais de pack Splice/Cymatics/etc. redistribué.'
  ],
  gaps:'Pas de multisample chromatique CC0 oud/sitar/koto ni vrai Rhodes CC0 : percussions/mallets CC0 + synthèse propre (hijaz…) + one-shots CC0 vérifiés pour konpa/afrobeat/Bollywood/arab.'
};

export function sampleBankFor(args={}){
  let list = SAMPLE_BANK;
  if(args.hosting) list = list.filter(s=>s.hosting.startsWith(String(args.hosting)));
  if(args.tradition) list = list.filter(s=>s.traditions.includes(args.tradition));
  if(args.genre) list = list.filter(s=>s.traditions.some(t=>t.includes(String(args.genre)))||s.categories.includes(String(args.genre)));
  if(args.category) list = list.filter(s=>s.categories.some(c=>c.includes(String(args.category))));
  return {status:SAMPLE_HOSTING_PLAN.status,plan:SAMPLE_HOSTING_PLAN,sources:list};
}

export function sampleBankLines(args={}){
  const {sources} = sampleBankFor(args);
  const lines=['','## Banque de samples vérifiée (licences, recherche 2026-12-15)',
    'Règle : royalty-free commercial ≠ redistribution. Hébergeable = CC0/PD vérifié fichier par fichier, ou CC BY avec crédit stocké. Le reste = production locale uniquement ou exclu.',
    `Statut : ${SAMPLE_HOSTING_PLAN.status}. ${SAMPLE_HOSTING_PLAN.why}`];
  for(const s of sources)
    lines.push(`- ${s.id} (${s.source}) : ${s.licence} ; commercial ${s.commercial?'oui':'NON'} ; attribution ${s.attribution} ; hébergement ${s.hosting} ; catégories ${s.categories.join(', ')} ; traditions ${s.traditions.join(', ')||'-'} ; ${s.url} ; ${s.notes}`);
  lines.push('Plan : '+SAMPLE_HOSTING_PLAN.steps.join(' '), 'Trous : '+SAMPLE_HOSTING_PLAN.gaps);
  return lines;
}
