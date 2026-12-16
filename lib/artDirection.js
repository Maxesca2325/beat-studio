// Art direction context for Beat Studio MCP — instrumental only.
// Beat Studio never records, generates or imitates a voice: "voice space"
// below means the pocket (register, density, phrase gaps, headroom) left
// free so a future singer/rapper can sit on the beat. No lyrics, no vocal
// performance instructions, no copied melody/sample/tag/signature.
// Decision layer above genre/tradition codes: intention first, notes after.

export const ART_DIRECTION_PRINCIPLES = [
  'Intention avant les notes : écrire en une phrase « ce beat doit faire ressentir X, et basculer vers Y au hook » avant de choisir genre, BPM ou gamme. Une émotion principale + une tension secondaire, jamais trois émotions qui se neutralisent.',
  'Un seul élément dominant à la fois : hook, basse, accord ou texture. Si deux éléments réclament l’attention au même moment, l’un des deux doit reculer (registre, densité, niveau ou silence).',
  'Le silence est un instrument : trou avant le hook, fin de phrase mélodique libre, coupure d’une mesure. Un beat qui ne respire jamais ne laisse aucune place à la voix ni à la mémoire.',
  'Signature obligatoire : chaque beat possède UN choix délibéré et reconnaissable (motif, timbre, cycle rythmique, silence placé) répété avec variation. Sans signature, c’est un fond sonore générique.',
  'Référence = paramètres, jamais copie : extraire tempo, cycle de groove, familles de timbres, densité, registre, structure et cible de mix d’un style de référence, puis transformer au moins trois de ces axes.',
  'Contraste plutôt qu’accumulation : l’énergie monte par soustraction/révélation (retirer puis rendre l’élément signature), pas en ajoutant une piste par section.',
  'Tester à voix nue mentale : fredonner le hook, taper le groove, imaginer la phrase chantée/rapée dans les trous. Si rien ne se fredonne et qu’aucune phrase ne trouve sa place, recommencer l’arrangement, pas le mix.'
];

// Emotional intentions. genres/traditions = terrains habituels (pas des
// interdictions : une intention explicite peut plier un genre, voir notes).
export const INTENTIONS = {
  triomphe:{label:'Triomphe / victoire',moods:['triomphe','victoire','fier','fierte','puissant','epique','triumph','victory','proud','anthem'],
    genres:['trap','pop','kpop','cinematic','bollywood'],traditions:['us_trap','pop_global','cinematic_trailer','kpop_jpop'],
    voiceSpace:'hook_devant',hookTypes:['motif_chantant','stab_accords','silence_et_drop'],
    harmony:'Mineur qui s’ouvre (i-VI-III-VII) ou majeur large ; cadence qui résout franchement au hook, jamais d’ambiguïté harmonique au moment de victoire.',
    rhythm:'Downbeats affirmés, kick qui marque les temps forts, montée rythmique (doublement de hats/percs) réservée au pré-hook.',
    density:'Couplet retenu (3-4 éléments de premier plan), hook plein mais lisible : le triomphe vient du contraste, pas du mur de son permanent.',
    register:'Hook mélodique aigu et clair au-dessus de la zone voix, accords larges en dessous, sub simple sur les racines.',
    dramaturgy:'Retenue → montée → révélation du hook → confirmation (hook répété varié) → outro qui résout. Ne jamais donner le hook plein dès l’intro.',
    avoid:'Tout fort dès le début, cuivres/cordes en continu, loudness écrasée qui supprime la montée.'},
  melancolie:{label:'Mélancolie / tristesse lumineuse',moods:['melancolie','triste','sombre doux','nostalgique doux','melancholy','sad','emotional','emouvant'],
    genres:['trap','rnb','lofi','pop','konpa'],traditions:['france_rap','rnb_neo_soul','lofi_chill','us_trap'],
    voiceSpace:'grand_ouvert',hookTypes:['motif_melodique','question_reponse','texture_signature'],
    harmony:'Mineur naturel/dorien, 7es et 9es, descente i-VII-VI ou i-iv ; une note de couleur (9e, #11) récurrente devient la signature émotionnelle.',
    rhythm:'Half-time ou pocket traînant, snare légèrement tard, hats espacés ; le groove porte la tristesse sans ralentir le pouls.',
    density:'Faible à moyenne : piano/guitare + basse + drums doux. Chaque note compte, les trous font partie de la phrase.',
    register:'Mélodie médium proche de la zone voix mais en réponses courtes ; accords ouverts laissant le centre libre.',
    dramaturgy:'Intro motif seul → couplet quasi nu → hook = même motif enrichi (octave, harmonie, contre-mélodie), pas un nouveau thème.',
    avoid:'Accords triades plates en boucle, reverb qui noie tout, mélodie bavarde qui pleure à la place de la voix.'},
  tension_menace:{label:'Tension / menace',moods:['tension','menace','sombre','dark','inquietant','danger','menacant','sinistre'],
    genres:['drill','trap','cinematic','dancehall'],traditions:['drill_uk_ny','chicago_drill','us_trap','cinematic_trailer'],
    voiceSpace:'grand_ouvert',hookTypes:['motif_melodique','hook_basse','silence_et_drop'],
    harmony:'Mineur/phrygien, b2 comme frottement signature, pédale de tonique ; éviter les résolutions confortables.',
    rhythm:'Syncopes qui évitent le downbeat, kick déplacé, silences avant les impacts ; la menace vient de ce qui n’arrive pas à temps.',
    density:'Très faible : 2-3 éléments, beaucoup de vide. Le vide tendu vaut plus qu’un empilement sombre.',
    register:'Motif grave ou médium sec, sub présent mais rare ; aigus limités à un élément froid (cloche, piano haut) en contraste.',
    dramaturgy:'Montée par retraits : chaque section enlève quelque chose avant le drop, l’entrée de la 808/basse est l’événement.',
    avoid:'Densité trap générique, slides partout, mélodie « dark » de gamme mineure au hasard sans motif.'},
  celebration:{label:'Célébration / fête',moods:['celebration','fete','joyeux','heureux','dansant','party','happy','joyful','festif'],
    genres:['afrobeat','konpa','pop','kpop','dancehall','reggaeton','house','bollywood','arabpop'],traditions:['afrobeats','konpa_gouyad','pop_global','reggaeton_dembow','mahraganat_arab','bollywood_filmi'],
    voiceSpace:'equilibre',hookTypes:['motif_chantant','signature_rythmique','question_reponse'],
    harmony:'Majeur ou dorien lumineux, boucle courte stable : la fête a besoin d’un sol harmonique prévisible pour danser dessus.',
    rhythm:'Cycle de danse reconnaissable (tresillo, dembow, kata, four-on-floor selon tradition), percussions en dialogue, jamais de temps mort rythmique au hook.',
    density:'Moyenne à élevée mais en couches rythmiques, pas mélodiques : une seule ligne mélodique, le reste groove.',
    register:'Hook chantant médium-aigu simple, percussions larges, basse dansante qui laisse le centre à la voix de fête.',
    dramaturgy:'Hook tôt (avant 30 s), alternance plein/coupure pour relancer la danse, break = percussions seules puis retour du hook.',
    avoid:'Harmonie compliquée, mélodies concurrentes, break trop long qui casse la piste.'},
  intimite:{label:'Intimité / confidence',moods:['intimite','doux','tendre','calme','proche','intimate','soft','chill','feutre'],
    genres:['rnb','lofi','konpa','pop'],traditions:['rnb_neo_soul','lofi_chill','konpa_gouyad'],
    voiceSpace:'grand_ouvert',hookTypes:['motif_melodique','texture_signature','question_reponse'],
    harmony:'7es/9es/11es, voice leading par plus petit intervalle, progressions qui glissent au lieu de sauter.',
    rhythm:'Pocket humain, swing doux, drums feutrés ; aucun transitoire agressif.',
    density:'Très faible : accords + basse ronde + un motif. L’intimité est un budget de densité, pas un preset de reverb.',
    register:'Tout près du centre mais bas en niveau, mélodie en réponses brèves sous la zone voix ou juste au-dessus en murmure instrumental.',
    dramaturgy:'Presque pas d’arc : micro-variations (une note d’accord change, une percussion entre) plutôt que drops.',
    avoid:'Drop, riser, sidechain audible, brillance pop : tout ce qui crie casse la confidence.'},
  nostalgie:{label:'Nostalgie / souvenir',moods:['nostalgie','souvenir','retro','vintage','ancien','nostalgia','throwback'],
    genres:['boombap','lofi','rnb','pop','konpa'],traditions:['boom_bap_soul','lofi_chill','rnb_neo_soul','konpa_gouyad'],
    voiceSpace:'equilibre',hookTypes:['motif_melodique','texture_signature','stab_accords'],
    harmony:'Accords jazzy/soul 7e-9e, boucle 2-4 mesures qui semble déjà connue sans citer aucun titre existant.',
    rhythm:'Swing MPC, quantize partielle, ghosts ; le passé se joue dans le micro-timing, pas seulement dans le crackle.',
    density:'Moyenne, boucle assumée : la répétition est le sujet, les variations se font par mutes et filtre.',
    register:'Chaleur médium, aigus adoucis, basse ronde ; un élément « souvenir » (piano feutré, guitare) porte le motif.',
    dramaturgy:'Boucle dès l’intro, drops par mute, outro qui laisse la boucle seule comme un souvenir qui s’éloigne (filtre).',
    avoid:'Crackle vinyle en cache-misère, sample ou chop reconnaissable non cleared, nostalgie = simple low-pass sur un beat moderne.'},
  urgence:{label:'Urgence / course',moods:['urgence','presse','rapide','stress','course','urgent','fast','anxieux'],
    genres:['drill','trap','house','kpop','arabpop'],traditions:['drill_uk_ny','mahraganat_arab','europe_house_techno','kpop_jpop'],
    voiceSpace:'equilibre',hookTypes:['signature_rythmique','hook_basse','motif_melodique'],
    harmony:'Pédale ou boucle 1-2 accords : pas le temps de voyager harmoniquement, la tension est rythmique.',
    rhythm:'Subdivisions qui s’accélèrent par section (croches → doubles → triolets en fin de phrase), kick insistant, peu de silences.',
    density:'Élevée rythmiquement, faible mélodiquement : un motif court répété, jamais deux lignes rapides ensemble.',
    register:'Basse/808 active au centre du propos, mélodie courte et sèche au-dessus, zone voix dégagée par brièveté des réponses.',
    dramaturgy:'Escalade par paliers de 4/8 mesures, coupure nette d’un temps avant le hook pour relancer, fin abrupte plutôt que fondu.',
    avoid:'Tout rapide tout le temps (plus aucune urgence perceptible), mélodie qui court après les drums.'},
  liberation:{label:'Libération / euphorie',moods:['liberation','euphorie','libre','envol','euphoria','free','uplifting','leger'],
    genres:['house','pop','afrobeat','amapiano','kpop'],traditions:['europe_house_techno','amapiano','pop_global','afrobeats'],
    voiceSpace:'piste_danse',hookTypes:['motif_chantant','texture_signature','silence_et_drop'],
    harmony:'Majeur/dorien ouvert, accords suspendus qui résolvent au drop ; la libération se prépare harmoniquement avant le drop.',
    rhythm:'Montée longue, filtre qui s’ouvre, drop = retour du kick plein après retrait ; le corps doit sentir l’attente.',
    density:'Croissante par couches sur 16-32 mesures, puis drop lisible : euphorie ≠ densité maximale permanente.',
    register:'Arpège/pad aigu qui monte en registre pendant la montée, hook large et lumineux, sub propre et simple.',
    dramaturgy:'Attente → pré-drop (silence ou filtre fermé) → libération → plateau → seconde montée plus courte. Réserver le meilleur élément pour la libération.',
    avoid:'Drop sans préparation, riser qui ne résout pas, euphorie par loudness seule.'},
  reve_hypnose:{label:'Rêve / hypnose',moods:['reve','hypnose','hypnotique','planant','dreamy','hypnotic','atmospherique','flottant'],
    genres:['house','amapiano','lofi','rnb','cinematic'],traditions:['amapiano','europe_house_techno','lofi_chill','cinematic_trailer'],
    voiceSpace:'instrumental_plein',hookTypes:['texture_signature','motif_melodique','hook_basse'],
    harmony:'Boucle modale stable (dorien), changements d’accords rares et lents ; l’hypnose vient de la stabilité, pas de la surprise.',
    rhythm:'Cycle régulier et prévisible, micro-variations de vélocité/filtre ; aucun fill spectaculaire.',
    density:'Moyenne mais homogène : les couches entrent/sortent lentement, jamais de coupure brutale sauf une, placée.',
    register:'Largeur stéréo et profondeur (reverb/delay synchronisés) plutôt que hauteur ; un motif médium flotte au centre.',
    dramaturgy:'Évolution par automation (filtre, reverb, densité) sur de longues sections ; l’arc est une dérive, pas un récit.',
    avoid:'Changements de sections type pop, hook criard, automation absente = boucle morte au bout de 30 s.'},
  rage_controlee:{label:'Rage contrôlée / défouloir',moods:['rage','colere','agressif','brut','anger','aggressive','hard','enerve'],
    genres:['drill','trap','dancehall','reggaeton'],traditions:['drill_uk_ny','chicago_drill','reggaeton_dembow','uk_grime_garage'],
    voiceSpace:'grand_ouvert',hookTypes:['hook_basse','signature_rythmique','silence_et_drop'],
    harmony:'Quasi nulle : 1-2 notes, frottements (b2, triton dosé) ; la rage n’a pas besoin d’accords, elle a besoin d’impact.',
    rhythm:'Impacts secs, vides violents, kick/808 en dialogue brutal ; chaque coup doit être compté.',
    density:'Faible mais forte : peu d’éléments, chacun au maximum de présence. Densité élevée = rage diluée.',
    register:'Sub et médiums durs devant, aigus coupants limités à un élément ; zone voix laissée libre pour crier/raper fort.',
    dramaturgy:'Alternance coup de poing / silence, hook = le pattern le plus brutal répété, bridge = retrait total avant le dernier assaut.',
    avoid:'Saturation partout, 808 qui masque le kick, agressivité par volume au lieu de par placement.'}
};

// Voice-space profiles: the pocket left for a future voice. Instrumental
// only — this sizes the empty chair, it never fills it with a fake voice.
export const VOICE_SPACE_PROFILES = {
  grand_ouvert:{label:'Grand ouvert (couplet rap / voix devant)',aliases:['ouvert','open','wide','verse','couplet','rap'],
    densityBudget:'2-3 éléments de premier plan au couplet, mélodie ≤ 4-6 notes/mesure avec au moins un trou de phrase toutes les 2 mesures.',
    register:'Centre 300 Hz-3 kHz quasi libre : accords en voicings ouverts (racine grave + extensions aiguës), mélodie en réponses courtes hors zone voix ou en dessous.',
    arrangement:'Hook instrumental présent mais couplet dépouillé ; la voix future est l’élément dominant du couplet, le beat répond dans ses respirations.',
    mix:'Headroom réel (-6 dBFS de crête en pré-master), médiums dégagés, reverb courte pour ne pas remplir les trous.',
    when:'Trap/drill/france rap, R&B, tout beat destiné à être rapé ou chanté en phrases longues.'},
  equilibre:{label:'Équilibré (voix et hook instrumental en dialogue)',aliases:['balanced','equilibre','dialogue','pop'],
    densityBudget:'3-4 éléments de premier plan, mélodie 6-10 notes/mesure au hook, moitié moins au couplet.',
    register:'Hook instrumental au-dessus de la zone voix (octave supérieure) ou en question/réponse stricte ; jamais la même octave en continu.',
    arrangement:'Couplet en retrait, hook partagé : motif instrumental reconnaissable + place pour un refrain chanté simple.',
    mix:'Centre partagé par sections, sidechain léger voix→pads pensé dès l’écriture (ducking simulé par densité).',
    when:'Pop, afrobeats, konpa, dancehall : refrain chanté + motif instrumental mémorable.'},
  hook_devant:{label:'Hook devant (motif instrumental = star)',aliases:['hook','refrain','hook_forward','motif'],
    densityBudget:'Le motif signature occupe le premier plan au hook ; couplet volontairement pauvre pour créer l’attente du motif.',
    register:'Motif dans la zone la plus audible (médium-aigu), tout le reste en dessous ou en périphérie stéréo.',
    arrangement:'Motif annoncé en intro (version nue), révélé plein au hook, varié ensuite ; voix future en phrases courtes autour du motif.',
    mix:'Motif sec et devant, accompagnement filtré/reculé au hook.',
    when:'Beat vendu sur son motif, pop/K-pop, triomphe, tout hook qui doit être reconnu en 2 secondes.'},
  piste_danse:{label:'Piste de danse (groove devant, voix en ponctuation)',aliases:['club','danse','dance','dancefloor','dj'],
    densityBudget:'Densité rythmique élevée, densité mélodique faible : 1 riff/accord répété, voix future en slogans courts.',
    register:'Basse/log drum et percussions occupent le propos ; médiums libres par brièveté des stabs, pas par absence.',
    arrangement:'Sections longues pour DJ, intro/outro mixables, drops lisibles ; le hook est rythmique autant que mélodique.',
    mix:'Sub mono strict, loudness club, tests mono/téléphone ; la voix ponctue, elle ne porte pas la structure.',
    when:'House, amapiano, reggaeton/dembow, mahraganat : le corps d’abord.'},
  instrumental_plein:{label:'Instrumental plein (aucune voix prévue)',aliases:['plein','full','instrumental','cinematique','cinematic','score'],
    densityBudget:'Budget libre mais hiérarchisé : un thème dominant, contre-mélodie dans ses silences, jamais trois lignes égales.',
    register:'Toute la tessiture utilisable ; le thème occupe le registre d’une voix imaginaire et doit pouvoir se fredonner.',
    arrangement:'Dramaturgie complète sans voix : exposition du thème, développement, climax, résolution.',
    mix:'Dynamique préservée, profondeur orchestrale/atmosphérique, pas de poche voix à protéger.',
    when:'Cinématique, lo-fi d’écoute, hypnose, beat d’ambiance assumé sans interprète.'}
};

// Memorable-hook recipes. Test commun : reconnu en 2 s, fredonnable,
// survit en mute de tout le reste, répété avec variation jamais copié-collé.
export const HOOK_TYPES = {
  motif_melodique:{label:'Motif mélodique signature',aliases:['melodique','melody','melodic','motif'],
    genres:['trap','drill','rnb','lofi','cinematic'],traditions:['us_trap','drill_uk_ny','france_rap','lofi_chill'],
    recipe:'2-5 notes, un intervalle caractéristique (b2, quarte, octave), rythme propre avec un silence placé ; répété 3 fois, la 4e varie (fin, octave ou harmonie).',
    memorability:'Test fredonnement : chantable après une écoute, sans l’accompagnement. Si le motif a besoin des accords pour exister, ce n’est pas encore un hook.',
    avoid:'Marche aléatoire dans la gamme, motif de 16 notes, même motif à toutes les sections sans variation.'},
  motif_chantant:{label:'Motif chantant (topline instrumentale)',aliases:['chantant','singable','topline','chant'],
    genres:['pop','kpop','afrobeat','konpa','bollywood','house'],traditions:['pop_global','kpop_jpop','afrobeats','konpa_gouyad','bollywood_filmi'],
    recipe:'Phrase de 2 mesures en arc (monte, culmine, résout), notes conjointes majoritaires + un saut signature, respiration en fin de phrase comme une vraie ligne chantée — jouée par un instrument, jamais une voix synthétique.',
    memorability:'Test topline : un chanteur pourrait poser des syllabes dessus sans changer une note ; le public peut le reprendre.',
    avoid:'Sauts partout, phrase sans respiration, hook qui arrive après 45 s.'},
  signature_rythmique:{label:'Signature rythmique',aliases:['rythmique','rhythm','rhythmic','groove'],
    genres:['dancehall','reggaeton','afrobeat','house','arabpop'],traditions:['dancehall_riddim','reggaeton_dembow','afrobeats','mahraganat_arab'],
    recipe:'Un cycle de kick/snare/percussions identifiable sans aucune mélodie (dembow, tresillo, kata…) + UN déplacement personnel du cycle, toujours au même endroit.',
    memorability:'Test tapotement : reconnaissable en frappant le rythme sur une table, mélodie mutée.',
    avoid:'Cycle copié d’un riddim célèbre, signature noyée sous 6 couches de percussions.'},
  hook_basse:{label:'Hook de basse / 808 / log drum',aliases:['basse','bass','808','log','log_drum'],
    genres:['drill','trap','amapiano','house','dancehall'],traditions:['drill_uk_ny','us_trap','amapiano','europe_house_techno'],
    recipe:'Ligne de basse mélodique courte (3-6 notes) avec un geste signature : slide placé, octave, note fantôme ; entrée de la basse traitée comme un événement d’arrangement.',
    memorability:'Test sub : hook encore identifiable sur petit haut-parleur grâce à l’harmonique de présence et au rythme.',
    avoid:'Basse qui double le kick en permanence, slides à chaque note, 808 non accordée.'},
  stab_accords:{label:'Stabs d’accords / riff harmonique',aliases:['stab','accords','chord','riff','stabs'],
    genres:['house','pop','boombap','kpop','dancehall'],traditions:['europe_house_techno','boom_bap_soul','pop_global','uk_grime_garage'],
    recipe:'Accord ou riff de 2-4 frappes syncopées, voicing signature (extension reconnaissable), réponses dans les trous de la phrase principale.',
    memorability:'Test mute mélodie : les stabs seuls racontent déjà le refrain.',
    avoid:'Accords plaqués sur chaque temps, voicings génériques I-V-vi-IV sans rythme propre.'},
  question_reponse:{label:'Question / réponse instrumentale',aliases:['question','reponse','call','response','call_response','dialogue'],
    genres:['konpa','afrobeat','rnb','dancehall','bollywood','arabpop'],traditions:['konpa_gouyad','afrobeats','dancehall_riddim','mahraganat_arab','bollywood_filmi'],
    recipe:'Phrase A (mélodie/guitare) de 1-2 mesures, réponse B (autre timbre/registre : basse, cuivres synth, seconde guitare) dans le trou laissé par A ; la réponse est plus courte que la question.',
    memorability:'Test dialogue : on entend deux « personnages » ; retirer la réponse crée un manque audible.',
    avoid:'Question et réponse en même temps, réponse qui copie la question à l’octave sans nouveau rythme.'},
  texture_signature:{label:'Texture / timbre signature',aliases:['texture','timbre','sound','atmosphere'],
    genres:['lofi','rnb','cinematic','house','amapiano'],traditions:['lofi_chill','rnb_neo_soul','cinematic_trailer','amapiano'],
    recipe:'Un son reconnaissable en 1 seconde (piano feutré + vinyle dosé, log drum, pad filtré qui respire) portant un motif minimal ; la texture est le hook, les notes restent simples.',
    memorability:'Test première seconde : identifiable avant même la fin de la première mesure.',
    avoid:'Preset d’usine non retravaillé, texture qui masque le motif, empilement de textures « jolies » sans hiérarchie.'},
  silence_et_drop:{label:'Silence puis drop',aliases:['silence','drop','coupure','break'],
    genres:['trap','drill','pop','house','kpop','cinematic'],traditions:['us_trap','pop_global','europe_house_techno','cinematic_trailer'],
    recipe:'Retrait net (1 temps à 1 mesure) juste avant le hook, puis retour de l’élément signature seul ou plein ; le silence crée la mémoire du moment.',
    memorability:'Test moment : on peut pointer la seconde exacte où « ça part » ; sans silence, pas de moment.',
    avoid:'Riser systématique avant chaque section, silence si long qu’il casse le groove de danse.'}
};

export const DENSITY_RULES = [
  'Budget de premier plan : 1 élément dominant + 1-2 soutiens audibles par section. Au-delà, chaque ajout exige un retrait (soustraction avant addition).',
  'Densité mélodique par profil voix : grand_ouvert ≤4-6 notes/mesure au couplet, equilibre 6-10 au hook, piste_danse densité rythmique élevée mais 1 seule ligne mélodique.',
  'Densité rythmique inverse de la densité mélodique : hats/percs chargés ⇒ mélodie rare ; mélodie chantante ⇒ drums simples. Jamais les deux au maximum.',
  'Variation de densité toutes les 4/8 mesures minimum : mute, fill, coupure, filtre. Une boucle identique 16 mesures = fond sonore, pas un beat.',
  'Compter les notes, pas les pistes : 8 pistes dont 5 en soutien discret valent mieux que 4 pistes toutes bavardes.'
];

export const REGISTER_RULES = [
  'Carte des registres : sub/808 (grave mono, un seul propriétaire), basse harmonique, accords (voicings ouverts), zone voix future 300 Hz-3 kHz protégée selon profil, hook au-dessus ou en réponses, air/hats en périphérie.',
  'Jamais deux éléments de premier plan dans la même octave en continu : déplacer d’une octave, filtrer ou faire taire l’un des deux.',
  'Choisir le registre du hook par rapport à la voix future : au-dessus (brillant, pop), en dessous (réponses graves, rap), ou en alternance question/réponse — jamais en concurrence frontale.',
  'Accords en voicings ouverts : racine grave + extensions aiguës, milieu creusé pour la voix ; triades serrées au centre = masquage garanti.',
  'Montée de registre = montée d’énergie : arpège/mélodie qui grimpe d’octave au pré-hook vaut un riser, en plus musical.'
];

export const CALL_RESPONSE_RULES = [
  'Question courte, réponse plus courte : phrase principale 1-2 mesures, réponse dans son trou de respiration, autre timbre ou autre registre.',
  'La réponse ne copie pas la question : nouveau rythme, fin de phrase différente, ou simple ponctuation (stab, fill, note de basse).',
  'Dialogues par tradition : deux guitares konpa, mélodie/basse drill, stab/percussions dancehall, lazma arab pop, contre-mélodie dans les silences (generate_counter_melody).',
  'Le silence peut être la réponse : après une phrase forte, un temps vide fait entendre la voix future et tend l’oreille.',
  'Au hook, question/réponse devient le motif mémorable ; au couplet, elle recule pour laisser les phrases de la voix mener.'
];

export const DRAMATURGY_RULES = [
  'Arc en 5 temps : exposition (motif nu ou groove seul) → retenue (couplet dépouillé) → tension (pré-hook : montée, filtre, silence) → révélation (hook plein) → résolution (outro qui rend le motif nu ou résout l’harmonie).',
  'Retenir l’élément signature : ne jamais donner hook + basse + pleine densité dès l’intro ; ce qui est déjà tout donné ne peut plus monter.',
  'Chaque section apporte UNE information nouvelle (élément, registre, harmonie, coupure) et en retire une autre ; sections identiques = arrangement à refaire.',
  'Le bridge/c-melo est un contraste, pas un remplissage : autre registre, autre densité ou autre couleur harmonique, puis retour du hook comme une évidence.',
  'Transitions motivées : riser/fill/impact/silence annoncent un changement réel ; une transition sans changement derrière est un tic générique.',
  'Fin pensée : outro résolu, coupure nette ou boucle qui s’éloigne — jamais un fondu par défaut faute de décision.',
  'Courbe d’énergie non monotone : plein → creux → plus plein. Un beat toujours à 100 % est perçu comme plat.'
];

export const REFERENCE_STYLE_RULES = [
  'Décomposer la référence en paramètres : fenêtre BPM, cycle de groove, familles de timbres, densité par section, registres, structure, cible de mix. Travailler sur les paramètres, jamais sur les notes.',
  'Transformer au moins trois axes (ex. même groove mais autre gamme + autre registre de hook + autre structure) ; en dessous, c’est une copie déguisée.',
  'Interdits absolus : mélodie, sample, tag, riddim, topline, signature sonore ou arrangement reconnaissable d’un titre/artiste existant.',
  'Nommer une tradition, pas un artiste, dans le projet (us_trap, konpa_gouyad…) ; si l’utilisateur cite un artiste, traduire en codes de tradition avant de composer.',
  'Test de distance : si un auditeur peut nommer le titre source en 5 secondes, recommencer. Viser « même famille, autre chanson ».',
  'Un marqueur régional maximum par section en plus du groove de base ; au-delà, c’est un costume, pas une tradition.'
];

export const ANTI_GENERIC_RULES = [
  'Tic IA : mélodie = marche aléatoire dans la gamme. Fix : motif de 2-5 notes avec intervalle signature, répété et varié.',
  'Tic IA : boucle 4 accords générique + tout joue tout le temps. Fix : budget de densité, soustraction par section, un élément dominant.',
  'Tic IA : vélocités plates, grille quantifiée à 100 %, swing identique sur toutes les pistes. Fix : micro-timing et swing différencié par piste selon la tradition.',
  'Tic IA : hook = mêmes accords plus fort. Fix : hook = motif/rythme/texture/silence identifiable, testé en mute du reste.',
  'Tic IA : 808 qui double le kick note pour note, ou basse fausse/non accordée. Fix : dialogue kick/basse, 808 accordée, slides placés.',
  'Tic IA : reverb/delay en nappe permanente qui remplit les trous de la voix. Fix : sends filtrés synchronisés, trous de phrase préservés.',
  'Tic IA : presets empilés sans palette (piano + pad + arpège + cloche « jolis » ensemble). Fix : palette courte et cohérente, un timbre signature.',
  'Tic IA : marqueurs de genre en costume (instrument « exotique » + gamme « orientale » + percussions carte postale). Fix : groove et structure de la tradition d’abord, 1 marqueur par section.',
  'Tic IA : riser/fill avant chaque section, drop sans résolution. Fix : transitions motivées par un vrai changement, silence parfois plus fort.',
  'Tic IA : sections interchangeables, énergie monotone, fin en fondu par défaut. Fix : dramaturgie en 5 temps, contraste de sections, fin décidée.',
  'Tic IA : aucun choix risqué, tout est « correct ». Fix : une signature assumée par beat, même imparfaite — c’est elle qu’on retient.'
];

const norm = v => String(v ?? '').toLowerCase().normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '').replace(/[\s-]+/g, '_').trim();

function findIn(catalog, value){
  if(!value) return null;
  const key = norm(value);
  const entries = Object.entries(catalog);
  const exact = entries.find(([id, e]) => id === key || (e.aliases || []).some(a => norm(a) === key));
  if(exact) return {id: exact[0], ...exact[1]};
  const partial = entries.find(([id, e]) => id.includes(key) || norm(e.label).includes(key));
  return partial ? {id: partial[0], ...partial[1]} : null;
}

const listOf = catalog => Object.entries(catalog).map(([id, e]) => ({id, ...e}));

// Filtered art-direction brief. Explicit intention/voiceSpace/hookType are
// never filtered out by genre/tradition (an intention may bend a genre);
// cross-filters only narrow catalogs without an explicit selection, and
// mismatches/unmatched values are reported instead of silently widened.
export function artDirectionFor(args = {}){
  const unmatched = [], notes = [];
  const intention = args.intention ? findIn(INTENTIONS, args.intention) : null;
  if(args.intention && !intention) unmatched.push('intention:' + args.intention);
  const voice = args.voiceSpace ? findIn(VOICE_SPACE_PROFILES, args.voiceSpace) : null;
  if(args.voiceSpace && !voice) unmatched.push('voiceSpace:' + args.voiceSpace);
  const hook = args.hookType ? findIn(HOOK_TYPES, args.hookType) : null;
  if(args.hookType && !hook) unmatched.push('hookType:' + args.hookType);

  let intentions;
  if(intention){
    intentions = [intention];
    if(args.genre && !intention.genres.includes(args.genre))
      notes.push(`Intention ${intention.id} hors de ses genres habituels pour ${args.genre} : garder l’intention, adapter harmonie/densité aux codes du genre.`);
    if(args.tradition && !intention.traditions.includes(args.tradition))
      notes.push(`Intention ${intention.id} inhabituelle pour la tradition ${args.tradition} : appliquer les codes de la tradition, teinter densité et dramaturgie par l’intention.`);
  } else {
    intentions = listOf(INTENTIONS);
    if(args.genre) intentions = intentions.filter(i => i.genres.includes(args.genre));
    if(args.tradition) intentions = intentions.filter(i => i.traditions.includes(args.tradition));
    if(args.mood){
      const m = norm(args.mood);
      const byMood = intentions.filter(i => i.moods.some(x => norm(x) === m || norm(x).includes(m) || m.includes(norm(x))));
      if(byMood.length) intentions = byMood;
      else notes.push(`Mood « ${args.mood} » sans intention dédiée : choisir l’intention la plus proche ci-dessous et la nommer explicitement avant de composer.`);
    }
  }

  let hookTypes;
  if(hook) hookTypes = [hook];
  else if(intention) hookTypes = intention.hookTypes.map(id => ({id, ...HOOK_TYPES[id]}));
  else {
    hookTypes = listOf(HOOK_TYPES);
    if(args.genre) hookTypes = hookTypes.filter(h => h.genres.includes(args.genre));
    if(args.tradition) hookTypes = hookTypes.filter(h => h.traditions.includes(args.tradition));
    if(!hookTypes.length){ hookTypes = listOf(HOOK_TYPES); notes.push('Aucun hook type dédié à ce genre/tradition : catalogue complet renvoyé, choisir par intention.'); }
  }

  let voiceSpace;
  if(voice) voiceSpace = [voice];
  else if(intention) voiceSpace = [{id: intention.voiceSpace, ...VOICE_SPACE_PROFILES[intention.voiceSpace]}];
  else voiceSpace = listOf(VOICE_SPACE_PROFILES);

  return {
    scope: 'instrumental-only (aucune voix enregistrée/générée/imitée ; voiceSpace = poche laissée libre pour un interprète futur)',
    filters: {genre: args.genre || null, tradition: args.tradition || null, mood: args.mood || null,
      intention: intention?.id || null, voiceSpace: voice?.id || null, hookType: hook?.id || null},
    unmatched, notes,
    principles: ART_DIRECTION_PRINCIPLES,
    intentions, voiceSpace, hookTypes,
    density: DENSITY_RULES, register: REGISTER_RULES,
    callResponse: CALL_RESPONSE_RULES, dramaturgy: DRAMATURGY_RULES,
    referenceStyle: REFERENCE_STYLE_RULES, antiGeneric: ANTI_GENERIC_RULES,
    available: {intentions: Object.keys(INTENTIONS), voiceSpace: Object.keys(VOICE_SPACE_PROFILES), hookTypes: Object.keys(HOOK_TYPES)}
  };
}

export function artDirectionLines(args = {}){
  const d = artDirectionFor(args);
  const lines = ['', '## Direction artistique (instrumental uniquement)',
    'Beat Studio ne produit aucune voix : pas d’enregistrement, pas de voix synthétique, pas de paroles. « Espace voix » = la poche (registre, densité, trous de phrase, headroom) laissée libre pour un interprète futur.',
    'Ordre de décision : intention émotionnelle → profil d’espace voix → type de hook → genre/tradition → notes. Rappeler get_beat_guidelines avec intention/voiceSpace/hookType pour le détail ciblé ; list_art_direction renvoie le même contexte en JSON.'];
  for(const n of d.notes) lines.push('- Note : ' + n);
  for(const u of d.unmatched) lines.push(`- Filtre non reconnu : ${u}. Valeurs : intentions ${d.available.intentions.join(', ')} ; voiceSpace ${d.available.voiceSpace.join(', ')} ; hookTypes ${d.available.hookTypes.join(', ')}.`);
  lines.push('', '### Principes');
  for(const p of d.principles) lines.push('- ' + p);

  lines.push('', '### Intention émotionnelle');
  if(d.intentions.length === 1){
    const i = d.intentions[0];
    lines.push(`- ${i.id} — ${i.label} : harmonie ${i.harmony}`, `- Rythme : ${i.rhythm}`,
      `- Densité : ${i.density}`, `- Registre : ${i.register}`,
      `- Dramaturgie : ${i.dramaturgy}`, `- À éviter : ${i.avoid}`,
      `- Profil voix recommandé : ${i.voiceSpace} ; hooks adaptés : ${i.hookTypes.join(', ')}.`);
  } else {
    for(const i of d.intentions)
      lines.push(`- ${i.id} (${i.label}) : voix ${i.voiceSpace}, hooks ${i.hookTypes.join('/')}. Détail : intention=${i.id}.`);
    if(!d.intentions.length) lines.push('- Aucune intention pour ces filtres : choisir dans ' + d.available.intentions.join(', ') + '.');
  }

  lines.push('', '### Espace voix (poche pour interprète futur)');
  if(d.voiceSpace.length === 1){
    const v = d.voiceSpace[0];
    lines.push(`- ${v.id} — ${v.label} : budget ${v.densityBudget}`, `- Registre : ${v.register}`,
      `- Arrangement : ${v.arrangement}`, `- Mix : ${v.mix}`, `- Quand : ${v.when}`);
  } else {
    for(const v of d.voiceSpace) lines.push(`- ${v.id} (${v.label}) : ${v.when} Détail : voiceSpace=${v.id}.`);
  }

  lines.push('', '### Hook mémorable');
  lines.push('- Test commun : reconnu en 2 secondes, fredonnable ou tapotable, survit en mute du reste, répété 3 fois puis varié la 4e. Hook tardif (>45 s) = hook raté.');
  if(d.hookTypes.length <= 3){
    for(const h of d.hookTypes)
      lines.push(`- ${h.id} — ${h.label} : ${h.recipe}`, `  ${h.memorability} À éviter : ${h.avoid}`);
  } else {
    for(const h of d.hookTypes) lines.push(`- ${h.id} (${h.label}). Détail : hookType=${h.id}.`);
  }

  const block = (title, rules) => { lines.push('', '### ' + title); for(const r of rules) lines.push('- ' + r); };
  block('Densité', d.density);
  block('Registre', d.register);
  block('Question / réponse', d.callResponse);
  block('Dramaturgie d’arrangement', d.dramaturgy);
  block('Style de référence sans copie', d.referenceStyle);
  block('Anti-générique / anti-IA (tics et correctifs)', d.antiGeneric);
  return lines;
}
