// Pro editing / arrangement / creative transforms for Beat Studio.
// Pure functions on project JSON: piano-roll transforms, arrangement,
// automation, transitions, variations, counter-melody and auto-mix correction.
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function rng(seed){let s=(seed>>>0)||1;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
export function defaultMix(){return{eq:{low:0,mid:0,high:0},comp:{threshold:-18,ratio:3,attack:.008,release:.16},sidechain:{amount:.35,source:'kick',release:.18},reverbSize:2.4,delayTime:.75,delayFeedback:.32,instrument:null,sample:null}}
export function normalizeProProject(p){
  p.automation=Array.isArray(p.automation)?p.automation:[];
  p.transitions=Array.isArray(p.transitions)?p.transitions:[];
  p.sustainPedal=Array.isArray(p.sustainPedal)?p.sustainPedal:[{step:0,value:1},{step:16,value:0}];
  p.sections=(p.sections||[]).map((s,i)=>({name:s.name||('Section '+(i+1)),bars:clamp(+s.bars||2,1,32),intensity:clamp(+s.intensity||80,0,120),muted:Array.isArray(s.muted)?s.muted:[],variation:s.variation||'base',transition:s.transition||'none',automation:s.automation||{}}));
  for(const tr of Object.values(p.tracks||{})){
    Object.assign(tr,{...defaultMix(),...tr});
    tr.eq={...defaultMix().eq,...(tr.eq||{})};tr.comp={...defaultMix().comp,...(tr.comp||{})};tr.sidechain={...defaultMix().sidechain,...(tr.sidechain||{})};
    tr.notes=(tr.notes||[]).map(n=>({step:clamp(+n.step||0,0,31),note:clamp(+n.note||60,0,127),len:clamp(+n.len||2,.25,32),vel:clamp(n.vel??.8,0,1),offset:clamp(+n.offset||0,-.5,.5),sustain:clamp(n.sustain??.35,0,1)}));
  }
  return p;
}
export function transformPianoRoll(project,track,opts={},scales={},sync){
  const tr=project.tracks[track];if(!tr)throw new Error('Piste inconnue: '+track);
  const r=rng(opts.seed??12345);const grid=clamp(opts.grid||1,.25,4);
  if(opts.quantize!==false&&opts.quantize!==undefined){const strength=clamp(opts.quantize,0,1);tr.notes.forEach(n=>{const pos=n.step+(n.offset||0);const snapped=Math.round(pos/grid)*grid;const next=pos+(snapped-pos)*strength;n.step=clamp(Math.floor(next),0,31);n.offset=clamp(next-n.step,-.5,.5)})}
  if(opts.humanize){const amt=clamp(opts.humanize,0,1);tr.notes.forEach(n=>{n.offset=clamp((n.offset||0)+(r()*2-1)*.18*amt,-.5,.5);n.vel=clamp(n.vel+(r()*2-1)*.16*amt,.05,1)})}
  if(opts.velocity!==undefined)tr.notes.forEach(n=>n.vel=clamp(opts.velocity,0,1));
  if(opts.velocityScale)tr.notes.forEach(n=>n.vel=clamp(n.vel*opts.velocityScale,0,1));
  if(opts.sustain!==undefined){tr.notes.forEach(n=>n.sustain=clamp(opts.sustain,0,1));project.sustainPedal=[{step:0,value:opts.sustain>0?1:0},{step:16,value:0}]}
  if(opts.snapToScale){const iv=scales[project.scale]||scales.minor;const allowed=new Set(iv.map(x=>(project.key+x)%12));tr.notes.forEach(n=>{if(!allowed.has(n.note%12)){for(let d=1;d<7;d++){if(allowed.has((n.note+d)%12)){n.note+=d;break}if(allowed.has((n.note-d)%12)){n.note-=d;break}}}})}
  if(opts.chord){const type=opts.chord;const intervals=type==='power'?[0,7]:type==='seventh'?[0,4,7,11]:type==='minor7'?[0,3,7,10]:[0,4,7];const roots=[...tr.notes];tr.notes=[];roots.forEach(n=>intervals.forEach(iv=>tr.notes.push({...n,note:clamp(n.note+iv,0,127),vel:clamp(n.vel*(iv===0?1:.82),0,1)})))}
  if(opts.transpose)tr.notes.forEach(n=>n.note=clamp(n.note+opts.transpose,0,127));
  if(sync)sync(project);return project;
}
export function editArrangement(project,opts={}){
  if(Array.isArray(opts.sections))project.sections=opts.sections;
  if(opts.addSection)project.sections.push(opts.addSection);
  if(opts.duplicateSection!==undefined&&project.sections[opts.duplicateSection])project.sections.splice(opts.duplicateSection+1,0,JSON.parse(JSON.stringify(project.sections[opts.duplicateSection])));
  if(opts.removeSection!==undefined&&project.sections.length>1)project.sections.splice(opts.removeSection,1);
  if(opts.moveSection){const[from,to]=opts.moveSection;const[s]=project.sections.splice(from,1);if(s)project.sections.splice(clamp(to,0,project.sections.length),0,s)}
  return normalizeProProject(project);
}
export function setAutomation(project,opts={}){
  const point={track:opts.track||'master',param:opts.param||'vol',section:clamp(opts.section||0,0,Math.max(0,project.sections.length-1)),step:clamp(opts.step||0,0,31),value:+opts.value||0,curve:opts.curve||'linear'};
  project.automation=[...(project.automation||[]).filter(a=>!(a.track===point.track&&a.param===point.param&&a.section===point.section&&a.step===point.step)),point];
  return project;
}
export function createTransition(project,opts={}){
  const section=clamp(opts.section??Math.max(0,project.sections.length-2),0,project.sections.length-1);
  const type=opts.type||'riser-fill';
  project.sections[section].transition=type;
  project.transitions=[...(project.transitions||[]).filter(t=>t.section!==section),{section,type,intensity:clamp(opts.intensity??.8,0,1),bars:1}];
  if(project.tracks.fx){project.tracks.fx.pattern[28]=.45;project.tracks.fx.pattern[30]=.75;project.tracks.fx.pattern[31]=.9}
  if(project.tracks.snare&&type.includes('fill')){[24,26,27,28,29,30,31].forEach((s,i)=>project.tracks.snare.pattern[s]=.35+i*.09)}
  return project;
}
export function createVariation(project,opts={},generate,sync){
  const seed=opts.seed??Date.now();const section=clamp(opts.section??1,0,project.sections.length-1);
  project.sections[section].variation=opts.name||('variation-'+seed);
  if(generate){const fresh=generate(JSON.parse(JSON.stringify(project)),seed);const keep=opts.tracks||['melody','hat','perc'];keep.forEach(id=>{if(fresh.tracks[id])project.tracks[id]=fresh.tracks[id]})}
  if(sync)sync(project);return project;
}
export function generateCounterMelody(project,opts={},scales={},sync){
  const iv=scales[project.scale]||scales.minor;const r=rng(opts.seed??98765);const root=72+project.key;
  const melody=project.tracks.melody?.notes||[];const used=new Set(melody.map(n=>n.step));
  const notes=[];let degree=4;
  for(let step=2;step<32;step+=2){if(used.has(step)&&r()<.75)continue;if(step>=14&&step<=15)continue;if(r()<.58){degree=clamp(degree+[-2,-1,1,2][Math.floor(r()*4)],0,13);const oct=Math.floor(degree/iv.length);notes.push({step,note:root-12+oct*12+iv[degree%iv.length],len:2,vel:.42+r()*.25,offset:0,sustain:.3})}}
  project.tracks.pad.notes=[...(project.tracks.pad.notes||[]).filter(n=>n.len>=8),...notes];
  project.counterMelody={seed:opts.seed??98765,notes:notes.length,rule:'Réponse dans les silences de la mélodie, registre inférieur, aucune copie.'};
  if(sync)sync(project);return project;
}
export function analyzeProject(project){
  const issues=[];const tracks=Object.entries(project.tracks||{});
  const loud=tracks.filter(([,t])=>t.vol>.95).map(([id])=>id);if(loud.length)issues.push('Pistes très fortes: '+loud.join(', '));
  const wet=tracks.filter(([,t])=>(t.reverb||0)>55).map(([id])=>id);if(wet.length)issues.push('Reverb excessive: '+wet.join(', '));
  const melodyNotes=project.tracks.melody?.notes?.length||0;if(melodyNotes>22)issues.push('Mélodie dense: laisser plus de silences pour la voix.');
  if((project.tracks.bass?.notes||[]).some(n=>n.note>55))issues.push('808/basse trop haute: risque de perte de sub.');
  if(!project.automation?.length)issues.push('Aucune automation: ajouter montée hook/drop.');
  if(!project.transitions?.length)issues.push('Aucune transition: ajouter riser/fill avant hook.');
  return{issues,sections:project.sections?.length||0,totalBars:(project.sections||[]).reduce((a,s)=>a+s.bars,0),melodyNotes};
}
export function autoMixCorrect(project,opts={}){
  const before=analyzeProject(project);
  for(const[id,tr]of Object.entries(project.tracks)){
    tr.vol=clamp(tr.vol,id==='kick'?.72:.18,id==='kick'?1:.92);
    tr.reverb=clamp(tr.reverb??10,0,id==='melody'||id==='pad'?42:28);
    tr.delay=clamp(tr.delay??4,0,32);
    tr.eq={low:id==='bass'||id==='kick'?2:-3,mid:id==='chords'||id==='melody'?-1:0,high:id==='hat'||id==='openhat'?2:0,...(opts.keepEq?tr.eq:{})};
    tr.comp={threshold:id==='kick'?-16:-20,ratio:id==='bass'?4:3,attack:.008,release:.16};
    tr.sidechain={amount:['bass','chords','pad','melody'].includes(id)?.42:0,source:'kick',release:.18};
  }
  if(project.tracks.kick)project.tracks.kick.pan=0;if(project.tracks.bass)project.tracks.bass.pan=0;
  project.autoMix={correctedAt:'stateless',before:before.issues,rule:'Niveaux contenus, sub centré, reverb maîtrisée, EQ de poche, compression par piste, sidechain kick.'};
  return project;
}
export function creativeGuidelines(){return['','## IA créative MCP','- generate_counter_melody : répond dans les silences, registre différent, jamais copie de la mélodie.','- create_transition : riser/fill/impact avant hook ou drop, intensité contrôlée.','- create_variation : régénère seulement les pistes choisies pour une section, conserve le hook reconnaissable.','- auto_mix_correct : corrige niveaux, reverb, EQ de poche, compression et sidechain avant export.','- analyze_project : détecte densité, sub trop haut, reverb excessive, absence automation/transition.']}
