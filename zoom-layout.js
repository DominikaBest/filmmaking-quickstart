// Presentation subpages retain the original nodes and their copy/save/media handlers.
function presentationPages(root, groups, key){
 const selected=Number(root.dataset.slide||0);
 const tabs=document.createElement('div');tabs.className='zoom-tabs';tabs.setAttribute('aria-label',key);
 const panels=groups.map(([label,nodes],i)=>{
  const panel=document.createElement('div');panel.className='zoom-panel';panel.dataset.panel=i;
  nodes.filter(Boolean).forEach(n=>panel.append(n));root.append(panel);
  const b=document.createElement('button');b.textContent=label;b.onclick=()=>{
   root.dataset.slide=i;
   panels.forEach((p,j)=>{p.hidden=j!==i;if(j!==i)p.querySelectorAll('video,audio').forEach(m=>m.pause())});
   [...tabs.children].forEach((t,j)=>{t.classList.toggle('active',j===i);t.setAttribute('aria-pressed',j===i)});
  };tabs.append(b);return panel;
 });root.prepend(tabs);root.classList.add('zoom-deck');tabs.children[Math.min(selected,groups.length-1)].click();
}
const planImages=['S02','S06','S01','S09','S05','S10','S11','S11A-pen-v01','S12'];
[...document.querySelectorAll('#timeline>div')].forEach((card,i)=>{
 const img=document.createElement('img');img.src=`assets/classroom-build/${planImages[i]}.png`;img.alt=card.querySelector('b').textContent+' · reference start image';card.querySelector('span').after(img);
});
// Shot-specific focus points: keep the performance, not the central architecture.
const planCropX=[54,25,12,47,35,51,91,74,10];
const finalCropX={S01:12,S04:17,S05:30,S07:92,S08:37,S09:45,S10:50,S11A:80,S11:100,S11B:50,S12:10};
function rhythmTimeline(timeline){
 timeline.classList.add('rhythm-timeline');
 [...timeline.children].forEach((card,i)=>{
  const img=card.querySelector('img');if(!img)return;
  const x=timeline.id==='timeline'?planCropX[i]:finalCropX[card.querySelector('span').textContent];
  img.style.objectPosition=`${x??50}% 50%`;
 });
 const key=document.createElement('p');key.className='rhythm-key';key.textContent='Block width = time in the edit · images are cropped to show the rhythm.';
 return [timeline,key];
}
const edit=document.querySelector('#edit'), editHeading=edit.querySelector('.heading'), plan=rhythmTimeline(document.querySelector('#timeline'));
const finalRoot=document.querySelector('#final-cut');
presentationPages(edit,[['Planned rhythm',[editHeading,...plan]],['Editing principles',[edit.querySelector('.three'),edit.querySelector('.banner'),edit.querySelector('.result')]],['The finished edit',[finalRoot]]],'Edit pages');
window.setupFinalPages=()=>{
 const root=document.querySelector('#final-cut'), heading=root.querySelector('.heading'), timelines=rhythmTimeline(root.querySelector('.final-timeline'));
 const layout=root.querySelector('.final-cut-layout'),figure=layout.querySelector('figure'),notes=layout.querySelector('.final-cut-notes'),list=notes.querySelector('ol');layout.remove();
 presentationPages(root,[['Final rhythm',[heading,...timelines]],['Watch versions',[figure]],['What changed',[notes]],['Shot timings',[list]]],'Final cut pages');
};window.setupFinalPages();
const sound=document.querySelector('#sound'), sf=document.querySelector('#sound-final');
const sh=sf.querySelector('.heading'),map=sf.querySelector('.sound-map'),player=sf.querySelector('.sound-player'),rules=sf.querySelector('.final-cut-notes');
presentationPages(sound,[['Sound plan',[sound.querySelector('.heading'),sound.querySelector('.three')]],['Seven sound layers',[sh,map,player]],['Mix rules',[rules]],['Export',[sound.querySelector('.export'),sound.querySelector('#download-plan'),sound.querySelector('#save-message'),sound.querySelector('.result')]]],'Sound pages');sf.remove();
window.addEventListener('hashchange',()=>{if(location.hash!=='#sound')document.querySelector('#sound-preview')?.pause()});
const trouble=document.querySelector('#troubleshoot');
presentationPages(trouble,[['Check the still',[trouble.querySelector('.heading'),trouble.querySelector('.split')]],['Fix one thing',[trouble.querySelector('.fixes'),trouble.querySelector('.result')]]],'Still review pages');
// Keep long source notes on their own page; the live sound map stays legible.
const soundNotes=document.createElement('div');soundNotes.className='sound-source-notes';
map.querySelectorAll('.sound-label').forEach(label=>{const note=document.createElement('p');note.innerHTML=`<b>${label.querySelector('b').innerHTML}</b><br>${label.querySelector('small').innerHTML}`;soundNotes.append(note);label.querySelector('small').remove()});
const sourcePanel=document.createElement('div');sourcePanel.className='zoom-panel';sourcePanel.hidden=true;sourcePanel.append(soundNotes);sound.append(sourcePanel);
const sourceButton=document.createElement('button');sourceButton.textContent='Track notes';sound.querySelector('.zoom-tabs').append(sourceButton);
sourceButton.onclick=()=>{sound.querySelectorAll(':scope>.zoom-panel').forEach(p=>p.hidden=p!==sourcePanel);sound.querySelectorAll(':scope>.zoom-tabs button').forEach(b=>{b.classList.toggle('active',b===sourceButton);b.setAttribute('aria-pressed',b===sourceButton)});document.querySelector('#sound-preview').pause()};
sound.querySelectorAll('.zoom-tabs button:not(:last-child)').forEach(b=>b.addEventListener('click',()=>sourcePanel.hidden=true));
document.querySelectorAll('.heading h1 br').forEach(br=>br.replaceWith(document.createTextNode(' ')));
const scenePage=document.querySelector('#scene'),feelings=scenePage.querySelector('.audience-feelings');
const feelingView=document.createElement('div');feelingView.className='split feeling-view';feelingView.append(scenePage.querySelector('#scene-art').cloneNode(true),feelings);feelingView.firstElementChild.removeAttribute('id');feelingView.firstElementChild.classList.add('emotion-art');
presentationPages(scenePage,[['Choose the moment',[scenePage.querySelector('.heading'),scenePage.querySelector('.split'),scenePage.querySelector('.result')]],['Audience feelings',[feelingView]]],'Scene pages');
