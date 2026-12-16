# Beat Studio

Studio instrumental mondial créé pour Maxime. L'outil ne contient pas d'IA fermée : les règles musicales, genres, grooves et contrôles qualité vivent dans l'outil. Un agent externe pourra le piloter plus tard via MCP avec le même modèle de projet JSON.

## Ouvrir

Option simple : ouvrir `index.html` dans un navigateur moderne.

Option serveur local :

```bash
cd ~/workspace/beat-studio
python3 -m http.server 8765
```

Puis ouvrir `http://localhost:8765`.

## Fonctionnalités MVP

- Projet : titre, genre, région/culture, tonalité, gamme, ambiance, progression, BPM, énergie, complexité, swing, humanisation, volume master.
- Genres mondiaux : trap, drill, boom bap, R&B, pop, konpa, dancehall, afrobeat, amapiano, reggaeton/dembow, house/afro house, lo-fi, cinématique, K-pop, arab pop/mahraganat, Bollywood pop.
- Arrangement : intro, couplet, refrain/hook, drop, outro, mesures, intensité, coupure de groupes par section.
- Séquenceur 32 pas : kick, snare/clap, hi-hat fermé/ouvert, percussions, 808/basse, accords, mélodie, pad/arpège, FX.
- Piano-roll lite pour basse, accords, mélodie et pad, avec gamme mise en valeur et octave.
- Génération par règles : drums de genre, basse accordée, accords en voicings, mélodie avec silences de phrase, variations, régénération par piste.
- Mixeur : preset son, volume, panoramique, filtre/EQ, reverb send, delay send, mute, solo.
- Exports : WAV complet normalisé, stems WAV par piste, MIDI multipiste, projet JSON, import JSON.
- Sauvegarde locale navigateur et brief JSON copiable pour agent IA / futur MCP.

## Risque principal contourné : son amateur ou trop IA

Le MVP priorise la qualité sonore sans samples externes :

- Drums en couches : transitoire, corps, queue, bruit filtré.
- Kick avec chute de pitch, clic contrôlé et corps grave.
- Snare/clap superposés selon preset.
- 808 accordée à la tonalité, glide entre notes, saturation douce, harmonique de présence.
- Vélocités variées, swing par genre, humanisation temporelle.
- Accords en voicings ouverts, pad détuné filtré, mélodie avec rests et phrases question/réponse.
- Ducking type sidechain : la musique baisse légèrement quand le kick frappe.
- Reverb convolutive et delay synchronisé au tempo.
- Filtre/EQ par piste, presets son par piste.
- Master : compression musicale, limiteur, normalisation de crête à l'export pour éviter le clipping.

Limite honnête : des synthèses WebAudio propres ne remplacent pas encore une vraie bibliothèque de samples premium. La roadmap qualité est donc : samples libres de droits vérifiés, one-shots drums par genre, instruments multisamplés, presets de mix par genre, analyse loudness LUFS, et comparaison A/B avec références commerciales.

## Roadmap MCP

Outils prévus pour le serveur MCP :

- `get_project`
- `generate_beat`
- `set_genre`
- `edit_pattern`
- `edit_notes`
- `set_arrangement`
- `set_mixer`
- `export_wav`
- `export_midi`
- `export_stems`
- `get_music_guidelines`

Le contexte MCP devra servir les codes par genre, pays, culture, structure, harmonie, groove, mixage et règles anti-amateur, comme Stak sert le contexte design.

## Licence et droits

Les sons du MVP sont synthétisés dans le navigateur. Avant de vendre ou distribuer un beat, vérifie les droits de tout sample externe ajouté, les licences des presets et les règles des plateformes.

## Serveur MCP

Beat Studio expose un serveur MCP (Streamable HTTP, JSON-RPC) :

- URL : `https://beat-studio-ruddy.vercel.app/mcp`
- Auth : token Bearer. Le token vit uniquement dans la variable d'environnement Vercel `BEAT_STUDIO_MCP_TOKEN` — jamais dans le code, jamais dans le chat.
- Pour le récupérer / le définir : Vercel → projet `beat-studio` → Settings → Environment Variables → `BEAT_STUDIO_MCP_TOKEN`. Ensuite, connecte l'agent via le flux de connexion sécurisé avec l'URL MCP et ce token.
- Auth Gemini / clients MCP OAuth : OAuth 2.1 authorization code + PKCE S256, refresh token, dynamic client registration et client préenregistré. Metadata : `/.well-known/oauth-protected-resource/mcp` et `/.well-known/oauth-authorization-server`. Endpoints : `/oauth/authorize`, `/oauth/token`, `/oauth/register`.
- Client Gemini préenregistré : ID `beat-studio-gemini` (modifiable par `BEAT_STUDIO_OAUTH_CLIENT_ID`). Génère le secret dans l'accueil Beat Studio, mets-le dans Vercel comme `BEAT_STUDIO_OAUTH_CLIENT_SECRET`, redéploie, puis colle le même secret dans le champ Code secret du client de Gemini. L'URI de redirection copiée depuis Gemini (`oauth-redirect.googleusercontent.com/...`) est acceptée automatiquement pour ce client. Pendant l'autorisation, Beat Studio demande le code d'approbation propriétaire : ton token MCP actuel, ou `BEAT_STUDIO_OAUTH_OWNER_SECRET` si tu définis cette variable séparée.
- Variables OAuth optionnelles : `BEAT_STUDIO_OAUTH_SIGNING_SECRET` (sinon dérivée des secrets existants), `BEAT_STUDIO_OAUTH_REDIRECT_URIS` (URI exactes supplémentaires, séparées par des virgules), `BEAT_STUDIO_PUBLIC_ORIGIN`.
- Projet stateless : chaque outil reçoit et renvoie le projet JSON complet ; l'agent le conserve entre les appels.

Outils MCP : `get_beat_guidelines`, `list_art_direction`, `list_producer_traditions`, `list_sample_bank`, `list_mix_presets`, `apply_mix_preset`, `list_genres`, `list_presets`, `create_beat_project`, `generate_beat`, `set_genre`, `set_bpm`, `set_key`, `regenerate_track`, `edit_pattern`, `edit_piano_roll`, `mix_track`, `export_midi`, `export_wav`, `export_mp3`, `export_stems`, `list_projects`, `get_project`, `list_instruments`, `list_drum_kits`, `list_loops`, `transform_piano_roll`, `edit_arrangement`, `set_automation`, `create_transition`, `create_variation`, `generate_counter_melody`, `analyze_project`, `auto_mix_correct` (34 outils).

Export MIDI réel côté serveur ; WAV 44,1 kHz et MP3 aperçu 320 kbps rendus dans le navigateur avec mastering LUFS/true-peak mesuré (approximation BS.1770) vers la cible du preset ; stems WAV 44,1 kHz sans normalisation loudness. Samples CC0/CC BY vérifiés hébergés en MP3 léger sous `samples/` (voir `LICENSES.md`), loader préférant l’hébergé puis le distant puis la synthèse. Aucun stockage serveur de projets pour l’instant.


## Contexte traditions des grands beatmakers (2026-12-15)

Recherche web mondiale intégrée au MCP (`lib/producerTraditions.js`) : 19 traditions filtrables par `genre`, `region`, `tradition` dans `get_beat_guidelines`, plus outil `list_producer_traditions`. Codes uniquement : drums, 808/basse, groove/swing, mélodie/harmonie, arrangement, sélection sonore, mix/master, règles anti-amateur/anti-IA. Aucune copie de mélodie, sample, tag, riddim ou signature ; les noms sont des traditions de référence, pas des instructions d'imitation.

## Direction artistique instrumentale

`lib/artDirection.js` : couche de décision au-dessus des codes de genre/tradition, intégrée à `get_beat_guidelines` et exposée en JSON par `list_art_direction`. Instrumental uniquement : aucune voix produite, `voiceSpace` désigne la poche (registre, densité, trous de phrase, headroom) laissée libre pour un interprète futur. 10 intentions émotionnelles (triomphe → rage contrôlée), 5 profils d'espace voix, 8 types de hook mémorable, règles densité/registre/question-réponse/dramaturgie, style de référence en paramètres sans copie, tics anti-générique/anti-IA avec correctifs. Filtres : `genre`, `tradition`, `mood`, `intention`, `voiceSpace`, `hookType` (alias FR/EN acceptés) ; une intention explicite n'est jamais écartée par genre/tradition, l'écart est signalé.

## Banque de samples et presets de mix (2026-12-15)

- `lib/sampleBank.js` : registre vérifié par licence. Règle centrale : royalty-free commercial ≠ redistribution. Hébergeable = CC0/PD vérifié fichier par fichier (VCSL, VSCO 2 CE, Virtuosity Drums, Karoryfer récent, Freesound/Openverse CC0 curés) ou CC BY avec crédit (Salamander piano). Splice/Cymatics/Looperman/Spitfire = production locale uniquement. BBC Sound Effects = exclu en commercial. Métadonnées seulement : aucun audio hébergé tant que vérification par fichier + stockage (Supabase reporté) + registre de provenance ne sont pas en place.
- `lib/mixPresets.js` : preset de mix/master pour les 19 traditions (niveaux dB, EQ, reverb/delay, sidechain, largeur, sub mono, LUFS/TP streaming et club). Appliqué par défaut à la création selon le genre, ou via `apply_mix_preset` ; cible stampée dans `project.mixPreset`.


## Lot complétude 1,2,3,4,5,7,10 (2026-12-15)

- 1 Instruments réels : registre multisample CC0/CC BY/original (`lib/instruments.js`), zones, provenance, loader navigateur et fallback synthèse en couches. Les fichiers tiers ne sont hébergés qu'après curation légère vérifiée fichier par fichier et crédit stocké.
- 2 Drums/808 réels : kits originaux en couches transient/body/tail, source acoustique CC0 Virtuosity déclarée, 808 CC0 seulement après vérification par fichier.
- 3 Piano-roll complet : vélocité, longueur, sustain, offset, quantize, humanize, snap gamme, accords, transpose, pédale sustain MIDI CC64.
- 4 Arrangement libre : sections ajout/duplication/retrait, variations, transitions, automation par section/pas/paramètre.
- 5 Mix pro : EQ 3 bandes, compression par piste, reverb/delay sends, sidechain kick réel dans le graphe WebAudio live et offline.
- 7 Loops/samples légaux : loops originales générées et emplacements CC0 curés avec provenance; aucun pack local-only redistribué.
- 10 IA créative MCP : contre-mélodie, transitions, variations, analyse projet et correction mix automatique.
- Hors périmètre choisi par Maxime : voix, comptes/cloud, import audio général.
