# Sample licences and provenance

Hosted audio in `samples/` is redistributed only from the verified CC0 / CC BY
URLs already pinned in `lib/instruments.js` (checked 2026-12-15). Every file
is MP3 at 44.1 kHz (Safari-compatible), transcoded with ffmpeg/libmp3lame,
CBR, no Xing header. The loader prefers `hostedUrl` / `hostedLayers`, then
the remote `url` / `layers`, then layered synthesis.

CC BY attribution (required): **Salamander Grand Piano V3 — Alexander Holm**
(piano files below). CC0 files require no attribution; sources are credited
anyway for provenance.

## `samples/piano-c2.mp3`

- Size: 160959 bytes
- SHA-256: `12cbc7c8a3cca5df62b1719652bd4802910a3c91a4c3f675d4e60c616b6f22b5`
- Licence: CC BY
- Attribution / source: Salamander Grand Piano V3 — Alexander Holm (https://sfzinstruments.github.io/pianos/salamander/)
- Original URL: https://raw.githubusercontent.com/sfzinstruments/SalamanderGrandPiano/3382bf9496bba2486f5ab0de55a264d1dfc38404/Samples/C2v12.flac
- Transforms: FLAC 48 kHz stereo → trim 0–8.0 s, fade-out 1.5 s, resample 44.1 kHz, MP3 CBR 160 kbps stereo, no gain

## `samples/piano-c3.mp3`

- Size: 140584 bytes
- SHA-256: `7ce77e93b19de644676f79e7bb56c12d6a2e2364c84d01d3baeab77e4913719d`
- Licence: CC BY
- Attribution / source: Salamander Grand Piano V3 — Alexander Holm (https://sfzinstruments.github.io/pianos/salamander/)
- Original URL: https://raw.githubusercontent.com/sfzinstruments/SalamanderGrandPiano/3382bf9496bba2486f5ab0de55a264d1dfc38404/Samples/C3v12.flac
- Transforms: FLAC 48 kHz stereo → trim 0–7.0 s, fade-out 1.5 s, resample 44.1 kHz, MP3 CBR 160 kbps stereo, no gain

## `samples/piano-c4.mp3`

- Size: 120731 bytes
- SHA-256: `f76c566cc70d6c4b01acb9b12670b3e05449d4867ad7cfe8d3b6668e0fee3ea8`
- Licence: CC BY
- Attribution / source: Salamander Grand Piano V3 — Alexander Holm (https://sfzinstruments.github.io/pianos/salamander/)
- Original URL: https://raw.githubusercontent.com/sfzinstruments/SalamanderGrandPiano/3382bf9496bba2486f5ab0de55a264d1dfc38404/Samples/C4v12.flac
- Transforms: FLAC 48 kHz stereo → trim 0–6.0 s, fade-out 1.2 s, resample 44.1 kHz, MP3 CBR 160 kbps stereo, no gain

## `samples/piano-c5.mp3`

- Size: 100878 bytes
- SHA-256: `f3698bb6955f6a1f4acba899052678cb221a9dddc56cd7b8bd848c62e914427b`
- Licence: CC BY
- Attribution / source: Salamander Grand Piano V3 — Alexander Holm (https://sfzinstruments.github.io/pianos/salamander/)
- Original URL: https://raw.githubusercontent.com/sfzinstruments/SalamanderGrandPiano/3382bf9496bba2486f5ab0de55a264d1dfc38404/Samples/C5v12.flac
- Transforms: FLAC 48 kHz stereo → trim 0–5.0 s, fade-out 1.0 s, resample 44.1 kHz, MP3 CBR 160 kbps stereo, no gain

## `samples/strings-c4-loop.mp3`

- Size: 100878 bytes
- SHA-256: `f24b94c2bc3c78475fed4ab635f6b1bb6ccb5593ae6992d6398a637d09d86203`
- Licence: CC0
- Attribution / source: VSCO 2 Community Edition, Versilian Studios (https://versilian-studios.com/vsco-community/) — attribution not required
- Original URL: https://raw.githubusercontent.com/sgossner/VSCO-2-CE/440300901dfe9275fd84e0b7763af1f8443ae62e/Strings/Violin%20Section/susVib/VlnEns_susVib_C4_v1.wav
- Transforms: WAV 44.1 kHz stereo → sustain segment 2.0–9.0 s, 5.0 s loop with 2.0 s equal-power crossfade of the tail into the head, +12 dB gain, MP3 CBR 160 kbps stereo. Loop points in lib/instruments.js (0.025–5.025 s) skip MP3 encoder delay

## `samples/guitar-c3.mp3`

- Size: 48633 bytes
- SHA-256: `451938885a9d92205431dc7f0de3ed2878c8ad136ac1974d75eb414b0727ab2f`
- Licence: CC0 (Karoryfer releases >= 2022-11-04)
- Attribution / source: Karoryfer Emilyguitar (https://shop.karoryfer.com/pages/free-samples) — attribution not required
- Original URL: https://raw.githubusercontent.com/sfzinstruments/karoryfer.emilyguitar/b4920dc662fd9cad6dcaccdeecffdd91c8725d8c/notes/c3_f_rr1.wav
- Transforms: WAV 44.1 kHz mono → trim 0–4.0 s, fade-out 0.8 s, MP3 CBR 96 kbps mono, no gain

## `samples/guitar-c4.mp3`

- Size: 48633 bytes
- SHA-256: `8905307bb868c7b041492b91792acf448657277142b8d6ef087998f6c323f441`
- Licence: CC0 (Karoryfer releases >= 2022-11-04)
- Attribution / source: Karoryfer Emilyguitar (https://shop.karoryfer.com/pages/free-samples) — attribution not required
- Original URL: https://raw.githubusercontent.com/sfzinstruments/karoryfer.emilyguitar/b4920dc662fd9cad6dcaccdeecffdd91c8725d8c/notes/c4_f_rr1.wav
- Transforms: WAV 44.1 kHz mono → trim 0–4.0 s, fade-out 0.8 s, MP3 CBR 96 kbps mono, no gain

## `samples/drum-kick.mp3`

- Size: 19689 bytes
- SHA-256: `fd6efb824152d4706b6c87c950115db1173dce4866df532f81ac2876ac9b74c1`
- Licence: CC0
- Attribution / source: Virtuosity Drums, Versilian Studios (https://versilian-studios.com/virtuosity-drums/) — attribution not required
- Original URL: https://raw.githubusercontent.com/sfzinstruments/virtuosity_drums/9f04cf9a734527edfbb0a4eee1f674e45bbf71bc/Samples/oh/kick/oh_kick_snon_vl1_rr1.flac
- Transforms: FLAC 48 kHz stereo → trim 0–1.2 s, fade-out 0.3 s, +48.8 dB peak-normalising gain (source is a very quiet vl1 layer, peak ≈ -52 dBFS), resample 44.1 kHz, MP3 CBR 128 kbps stereo

## `samples/drum-snare.mp3`

- Size: 19689 bytes
- SHA-256: `e10420a27e61667802fb7cb601299108941cbb3424171c97c79e4b52620228a6`
- Licence: CC0
- Attribution / source: Virtuosity Drums, Versilian Studios (https://versilian-studios.com/virtuosity-drums/) — attribution not required
- Original URL: https://raw.githubusercontent.com/sfzinstruments/virtuosity_drums/9f04cf9a734527edfbb0a4eee1f674e45bbf71bc/Samples/oh/snare/oh_snare_center_vl10.flac
- Transforms: FLAC 48 kHz stereo → trim 0–1.2 s, fade-out 0.4 s, +15.2 dB peak-normalising gain, resample 44.1 kHz, MP3 CBR 128 kbps stereo

## `samples/drum-hat.mp3`

- Size: 10076 bytes
- SHA-256: `fad652691e1e99d0d052de0876cde7f9f4e751e428b1ecf936ffe524ca32e3e8`
- Licence: CC0
- Attribution / source: Virtuosity Drums, Versilian Studios (https://versilian-studios.com/virtuosity-drums/) — attribution not required
- Original URL: https://raw.githubusercontent.com/sfzinstruments/virtuosity_drums/9f04cf9a734527edfbb0a4eee1f674e45bbf71bc/Samples/oh/hh/oh_hh_closed_vl4_rr1.flac
- Transforms: FLAC 48 kHz stereo → trim 0–0.6 s, fade-out 0.2 s, +3.3 dB peak-normalising gain, resample 44.1 kHz, MP3 CBR 128 kbps stereo

## `samples/drum-shaker.mp3`

- Size: 16763 bytes
- SHA-256: `9af657e2d5c4779ace431eba2e0c91d2390648f43ff7c58eef8934f384898874`
- Licence: CC0
- Attribution / source: Virtuosity Drums, Versilian Studios (https://versilian-studios.com/virtuosity-drums/) — attribution not required
- Original URL: https://raw.githubusercontent.com/sfzinstruments/virtuosity_drums/9f04cf9a734527edfbb0a4eee1f674e45bbf71bc/Samples/perc/oh/shaker/LShaker_Shake1D_rr1_Overhead.wav
- Transforms: WAV 44.1 kHz stereo → trim 0–1.0 s, fade-out 0.3 s, +13.6 dB peak-normalising gain, MP3 CBR 128 kbps stereo

## Not hosted

- Greg Sullivan electric piano (CC BY): the pinned URL in `lib/instruments.js`
  (https://raw.githubusercontent.com/sfzinstruments/GregSullivan.E-Pianos/8c3e581acda3594b553948ff0222d4f84a698376/Wurlitzer%20EP200/Samples/c3f.flac)
  returned HTTP 404 on 2026-12-15, so nothing was downloaded or hosted for it;
  the EP zone keeps its remote URL and synth fallback until a verified URL is
  re-pinned. No substitute source was fetched.
- VCSL world instruments and the 808: no verified file URLs in the registry
  (synthesis / fallback only), nothing hosted.

Total hosted samples: 787513 bytes (0.75 MiB), budget 10 MB.


## Transport encoding

Hosted files are stored as `samples/*.mp3.b64` (base64 text transport of the exact MP3 bytes listed above) because the repository publishing route is text-only. The Beat Studio loader decodes base64 in the browser, then decodes the MP3 with WebAudio. Licence, attribution and provenance are unchanged.
