const $=s=>document.querySelector(s),app=$('#app'),modal=$('#viewer')
const {shots,masters,plates,houses,book}=examples
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const section=(title,description='')=>'<h2>'+title+'</h2>'+(description?'<p>'+description+'</p>':'')
const details=(title,body,cl='')=>'<details class="'+cl+'"><summary>'+esc(title)+'</summary>'+body+'</details>'
const copy=(text,title='Copy prompt')=>'<pre>'+esc(text)+'</pre><button class="copy">'+title+'</button>'
const img=(name,cap,cls='')=>'<figure class="'+cls+'"><button type="button" class="zoom" aria-label="Enlarge '+esc(cap)+'"><img src="demo/'+name+'.jpg" alt="'+esc(cap)+'" loading="lazy"></button><figcaption>'+esc(cap)+'</figcaption></figure>'
const group=(arr,cls='pair')=>'<div class="'+cls+'">'+arr.join('')+'</div>'
const pics=(arr,cls)=>group(arr.map(a=>img(...a)),cls)
const vid=(file,title,cover=file,cls='movie')=>'<figure class="'+cls+'"><video controls playsinline preload="none" aria-label="'+esc(title)+'" poster="demo/'+cover+'.jpg" src="'+(file.includes('.')?file:'demo/'+file+'.mp4')+'"></video><figcaption>'+esc(title)+'</figcaption></figure>'
const audio=(src,title)=>'<audio controls preload="none" aria-label="'+esc(title)+'" src="'+src+'"></audio>'
const navLinks=items=>'<div class="jump">'+items.map(([id,label])=>'<a href="#'+id+'">'+label+'</a>').join('')+'</div>'
const refs=arr=>pics(arr.map(([label,key],i)=>[key,(i+1)+' · '+label]),'thumbs')
const gate=[['1045c9658ed7cadfaf.mp4','v01 · Watch Tobias in teal. Which side does he appear to be on?','g1-12'],['24a3ffb66033646f82.mp4','v03 · Watch his starting mark beside Celestia. Now follow his feet.','g3-12'],['e57a38725516afcc8f.mp4','v09 · The dialogue is tighter. Can you see Linney register his choice?','g9-12']]
const pages=[
['script','Script','Whose scene is this?','Linney arrives at the academy expecting to fight for her place. The surprise is that someone she barely knows stands up for her.',
'Read my scene. Name the viewpoint character, what they expect at the start and what changes by the end. Keep my dialogue intact. Mark each spoken line, voiceover and silent reaction separately. Give me a numbered recording list and the physical actions the audience must see. Wait for my approval before planning cameras.',
()=>section('The gate scene','An adapted excerpt from Episode 1. Read it aloud once, then read just the action.')+'<pre class="script">'+esc(examples.scene)+'</pre>'+section('Whose choice do we watch?','Tobias makes the choice. Linney feels the surprise. If we stay on his face while he speaks, we miss both his crossing and what it means to her.')+pics([['stillG-Eb','Tobias interrupts Celestia.'],['stillG-Fb','Linney hears an unexpected ally.']])],
['voices','Voices · ElevenLabs','Record the voices first','Listen without the picture. At what word would you turn to look at Tobias?',
'Prepare my approved script for ElevenLabs. List the cue ID, character, exact spoken words and a separate performance note. Keep voiceover and dialogue distinct. After I provide the chosen takes, assemble a dialogue-only guide and a cue sheet at 24 fps. Measure the recordings. Preserve breaths and meaningful pauses. Flag clipped words. Export a WAV and state its start frame.',
()=>audio('gate-dialogue.m4a','Gate v09 · sound only')+'<p>19.5 seconds from the gate rehearsal. Listen for the pause after Celestia’s name.</p>'+section('From a line to a performance')+'<ol><li>Audition each voice in <a href="https://elevenlabs.io/docs/overview/capabilities/text-to-speech">ElevenLabs</a>. Try the same line twice with different intentions. Keep the voice choice consistent across scenes.</li><li>Save each take by scene, speaker and cue. In Resolve, assemble a conversation. Let Linney have a beat to absorb the interruption.</li><li>Put the guide WAV in Blender’s Video Sequencer. Match the start frame and frame rate, then mark changes of speaker and reactions.</li></ol>'+details('Watch the same exchange with the picture',vid(...gate[2]))+section('Check the returned performance','The voice track sets the rhythm of the animatic. When a generated take returns with its own dialogue, check its mouth movements with its own audio first. The two performances can have different pauses.')+navLinks([['video/G-E','Compare the two G-E performances →']])],
['visuals','Set comps & visuals','Which parts of the reference belong in our set?','One photo can tell us how the roof is built. Another can tell us how small a student should look under it.',
'Sort my visual references into architecture, human scale, materials, light and season. Identify the details to borrow from each reference and the details to leave out. Separate photographs, film comparisons and AI concepts. Give me one design brief, the missing reverse views and a list of unresolved choices. Do not generate yet.',visuals],
['set','Build the 3D set','Build a set the actors can walk through','Follow the same route from the road, through the gate and across the court. Check the view in both directions.',
'Inspect the approved set references. In Blender, use meters. Start with a floor plan and a human figure. Block the masses, entrances and traversable route. Give me eye-level views from the approach, threshold and reverse, plus an overhead. Save a version. After approval add piers, arches, recesses, trees and door depth without moving camera marks. Render matched before and after frames.',buildSet],
['actors','Block the scene with actors','When does Tobias choose a side?','Keep one camera wide enough to see all three actors. If we can follow the entire exchange from there, that camera may become our master.',
'Use the approved set, character sheets and dialogue WAV. Place clothed actors with hands, feet and correct proportions. Show me their starting positions before animation. Start Tobias beside Celestia. During her warning he crosses to Linney. Give Linney a surprised look. Add Winchester and two students inside the court, then small moving groups. Keep the path clear. Make one continuous master playblast with dialogue, a frame counter and an overhead view. Stop for notes.',actors],
['master','Create the master shot','What motivates the camera move?','First let the bird lead us to Linney. Then let the change in allegiance and the walk into the academy lead the camera.',
'Keep our approved blocking and dialogue. Create a smooth, uninterrupted master camera in Blender. Specify a starting frame, a reason for the camera to move and where it settles. Ease the crane through the turn. Keep the actors walking naturally and protect eyelines. Render a numbered playblast with guide audio, plus the opening, midpoint and final frame. Flag any hidden action before adding cuts.',
()=>section('01 · Follow the crow','The crow leaves the gargoyle, returns to the frame and draws us down to a small figure against a vast school.')+vid('crow','M02 · Revised Blender camera, v37 · 15 seconds','crow1')+details('Compare the generated crane move',vid('crowfinal','M02 · Generated result','setcrowA'))+section('02 · Come around the trio','Watch the moment the camera can see Linney’s face again. The turn lets us cross the line without losing our bearings.')+vid('swing','Academy gate · Blender crane v09','swing5')+section('03 · Walk and talk','Linney keeps pace. Nobody cuts between them. Look for the wave that gives her a reason to comment on how many people he knows.')+vid('walk','Courtyard to the hall · walking master v08','walk13')],
['close','Direct the close-ups','Cut to the person who feels it','Hold the master when the audience needs to see a choice. Cut closer when we need to see what that choice costs.',
'Work from a copy of the approved master. Keep the dialogue, actor marks and original camera. Add separate cameras for speakers, listeners and the two-shot. Use the rule of thirds, matching eyelines and clear angle changes. Keep a shoulder and hair in the foreground for over-the-shoulder shots. Return to the master before Tobias crosses. Cut the close-ups into the guide and show me a single synced preview.',closeups],
['list','Create the shot list','Episode 1 shot list','Read down the list or jump to a shot. Every row includes a playable Blender excerpt and its first frame.',
'Read my approved Blender masters and coverage edit. Preserve existing IDs. Export a shot list grouped by scene with ID, action, camera, source version, in frame, exclusive out frame, frame rate, first-frame still and matching playblast. Keep overlapping master handles separate from cut durations. Flag missing media and mismatched frame rates. Do not invent timecodes.',shotList],
['plates','Background plates','Which wall is behind the actor?','The camera determines the background. Compare each empty Blender view with the finished plate before placing a character.',
'For the exterior approach, main court and inner court, render empty north, south, east and west views from the approved Blender geometry. Preserve camera height, lens, perspective and door positions. Use the masonry and canopy references for surface and season. Add closer views of the gate and the open hall. Show each geometry frame beside its clean plate and list the exact inputs in order.',platePage],
['image','Create image asset folders','Build the first finished frame','One folder per shot. The Blender frame controls the pose and camera. The other images supply the set, identity, costume, props and lens treatment.',
'Prepare one still-image folder per approved shot. Include the exact Blender frame, empty geometry, correct directional plate, character and costume references, props, magic and lens examples. Label the role of every reference in upload order. Preserve body direction and eyelines. Write a 4K image prompt and show me a contact sheet for approval. Do not submit a render.',()=>packets(false)],
['video','Create video asset folders','From the still to the performance','Compare the guide and returned take separately. Start with Tobias in G-E. Does the pause after Celestia’s name still fit the edit?',
'Build one video folder per approved shot with the final first frame, Blender motion preview, character sheets, prop references, guide WAV, cue sheet and performance prompt. Identify who speaks and who only listens. Keep voiceover off the lips. Preserve native picture and sound together on returned takes. Check lip sync, eyeline, action and handles against the playblast. Report differences before queuing or editing.',()=>packets(true)]]
function visuals(){
 const houseRows=houses.map(([name,inputs])=>{
 const title=name.slice(6).replaceAll('_',' ').replace('MASTER','').replaceAll('-',' ')
 return '<div>'+img(name,title)+details('Inputs',inputs.map(label=>{
 const key=Object.keys(book).find(k=>book[k]===label)
 return key?img(key,label):'<div>'+esc(label)+'</div>'
 }).join(''))+'</div>'})
 const looks=(a,b)=>pics(Object.keys(book).filter(k=>k.startsWith('look')&&+k.slice(4)>=a&&+k.slice(4)<=b).map(k=>[k,'Lookbook · '+k.slice(4)]),'thumbs')
 return navLinks([['visuals/academy','Morrigan'],['visuals/house','Nantucket'],['visuals/listing','Listing photos'],['visuals/lookbook','Christmas lookbook']])+
 '<div id="academy">'+section('Morrigan Academy · the Great Hall','We liked the size of the crowd in the film comparison. Yale gave us the architecture. Keeping those decisions separate stopped the hall from becoming a replica.')+
 pics([['potter','Harry Potter · compare the height of the people to the doors and the width of the aisle.'],['yale','Yale Commons · look at the timber roof, tall side windows and hanging lights.']],'pair comp')+
 section('Our AI designs','Follow the arches and the direction of daylight from one view to the next.')+
 pics([['setref1','Gatehouse · entrance and towers'],['setref2','Academy · autumn courtyard'],['hallN','Great Hall · north plate'],['hallE','Great Hall · east plate'],['hallS','Great Hall · south plate'],['hallW','Great Hall · west plate']])+'</div>'+
 '<div id="house">'+section('Nantucket · Bend House','For Catch My Wish we took the asymmetry of the summer house into a winter setting. Watch the shape of the roof and the distance between the buildings.')+
 pics([['listing03','Listing 03 · driveway and offset buildings'],['house-S01_EXT_N_compound-high_MASTER_v02','AI plate · the winter compound'],['listing17','Listing 17 · the entrance at dusk'],['house-S01_EXT_N_house-front_MASTER_v03','AI plate · revised front elevation'],['listing14','Listing 14 · sidelights and foyer'],['house-S01_EXT_N_door-close_MASTER_v02','AI plate · the front step']])+
 details('All '+houses.length+' AI house plates and their inputs',group(houseRows,'grid'))+'</div>'+
 '<div id="listing">'+section('Nantucket listing references','The Berkeley Avenue listing on Nantucket. Open any photo to compare the building, rooms, entrances and sightlines.')+
 pics(Object.keys(book).filter(k=>k.startsWith('listing')).map(k=>[k,'Berkeley · '+k.slice(-2)]),'thumbs')+'</div>'+
 '<div id="lookbook">'+section('Christmas lookbook','The house gave us the floor plan. The lookbook helped us choose snow, warm practical lights, decorations and the way faces read against them.')+
 details('Winter light and performance',looks(2,20))+details('Nantucket streets and exteriors',looks(21,59))+details('Interiors, parties and close-ups',looks(60,105))+'</div>'
}
function buildSet(){
return details('Before building · connect Blender to your AI assistant','<p>Install <a href="https://www.blender.org/download/">Blender</a>. Save a test scene. Use a local assistant that can run Blender Python in your project folder or a live connector such as <a href="https://higgsfield.ai/plugins/blender">Higgsfield Bridge</a>. Rename the cube. A live bridge should see the change immediately. A file-based assistant needs a new save.</p>'+copy('Read only. Report my open Blender scene, object names and frame. Tell me whether you checked a live scene or a saved file. If you cannot access Blender, give me a short Python script to run in Blender and tell me what output to share.'))+
section('01 · Start with masses','Find the arch and the walking route on the plan. At this stage the shapes only need to tell us where a person fits.')+pics([['plan','First campus plan'],['old23','Early arch test'],['old32','The route across the campus']],'trio tall')+
section('02 · Walk the gate','A facade can look convincing straight on. Walk underneath it to find out whether the passage has depth.')+pics([['setApproach','Approach'],['setPassage','Under the arch'],['setReverse','Reverse from the court']],'trio')+
section('03 · Compare the same camera before and after','Watch the roofline, window recesses, gate towers and the stone piers. The route stays fixed as the architecture develops.')+['Campus','Gate','Facade','Court','Hall'].map(k=>pics([['before'+k,k+' · simpler geometry'],['after'+k,k+' · revised geometry']])).join('')+
section('04 · Test both thresholds')+pics([['gateframe','The gate from walking height'],['hallframe','The open hall doors with depth beyond']])
}
function actors(){
return section('01 · Cast the foreground','Linney carries the case in her left hand. Celestia owns the doorway. Tobias begins close enough to look like her ally.')+
pics([['ref-Linney','Linney · arrival costume'],['ref-Celestia','Celestia · wand hand'],['ref-Tobias','Tobias · school uniform']],'trio')+
pics([['beforesize','Before the height correction'],['aftersize','After · check shoulders against the set']])+
details('How tall are the actors?', '<p>We measured from the soles to the top of the head, excluding hair. In the gate file, Linney measures 1.62 m, Celestia 1.69 m, Tobias 1.79 m and Winchester 1.82 m. Check eye height before adjusting the camera.</p>'+pics([['ref-Winchester','Winchester · in conversation'],['ref-Students','Background students · separate clusters']]))+
section('02 · Place the witnesses','Winchester faces two students inside the arch. The rest gather in the court. Protect the route that Tobias will cross.')+
pics([['g1-3','The confrontation at the threshold'],['g3-12','Winchester and the courtyard groups'],['M09','Walkers and conversations at different depths'],['M17','Carry the crowd into the hall']])+
section('03 · Test the action three times','Watch the man in teal. At the end of each version, whose side does he appear to be on?')+gate.map(x=>vid(...x)).join('')+
section('04 · Does the camera earn the master?','Watch the complete gate rehearsal. We need the wand, the shield, the crossing and Linney’s reaction to fit in one continuous view. If they do, we can keep the camera as our master and decide later where to cut closer.')+vid('gatepass','Full gate rehearsal · v09','gatepass30')
}
function closeups(){
return vid('cut','The gate exchange with dialogue · Blender coverage v35','G-C')+section('Who owns the next cut?','Start with Linney’s challenge. Let Celestia hear the end of it. Stay on Linney long enough to see her surprise when Tobias steps in. Return to the master before he crosses.')+
pics(shots.filter(x=>x.id.startsWith('G')).map(x=>[x.id,x.id+' · '+x.beat]),'grid')+details('Play the longer cut through the introductions',vid('coverage','Gate coverage through the welcome','G-A'))+details('Walk to the Great Hall · singles and reactions',pics(shots.filter(x=>x.id.startsWith('W')).map(x=>[x.id,x.id+' · '+x.beat]),'grid'))+details('Great Hall · how close should the camera get?', '<p>Watch the distance change. We moved closer as the argument became intimate, held on both faces, then let them step apart. The wider shot gives them room to recover.</p>'+pics([['eye6','Cassius · close-up'],['eye9','Linney · reverse'],['eye16','Cassius · hold the look'],['eye18','Linney · hold the answer']])+img('eye24','Back to a medium as the conversation changes.')) 
}
const mf=id=>+id.slice(1)<2?'Opening':+id.slice(1)<9?'Gate':+id.slice(1)<17?'Walk':+id.slice(1)<40?'Hall':'Closing'
const links=id=>'<div class="assetlinks">'+[['list','Shot'],['image','Image inputs'],['video','Video inputs']].filter(([p])=>p!==route).map(([p,label])=>'<a href="#'+p+'/'+id+'">'+label+' ↗</a>').join('')+'</div>'
function searchable(data,buttons,html){
 return '<div class="filters"><input type="search" id="search" placeholder="Find a shot or character" aria-label="Find a shot or character">'+['All',...buttons].map((a,i)=>'<button class="'+(i?'':'active')+'" data-group="'+a+'">'+a+'</button>').join('')+'<span id="count">'+data.length+' shots</span></div><div id="results">'+data.map(x=>'<article id="'+x.id+'" data-cat="'+(x.id.startsWith('M')?mf(x.id):x.id.startsWith('W')?'Walk':'Gate')+'" data-text="'+esc([x.id,x.beat,x.subject].join(' ').toLowerCase())+'">'+html(x)+'</article>').join('')+'</div>'
}
function shotList(){
 return '<p><b>M01–M42</b> &nbsp; The original episode master plan, cut from the v41 screening with the position map. Adjacent windows overlap. <b>G-A–G-J</b> and <b>W01–W09</b> are the later gate and walk close-ups on the v35 edit clock. Timecodes read minutes, seconds and frames at 24 fps.</p>'+navLinks([['list/M01','Master plan'],['list/M17','Great Hall'],['list/G-A','Gate close-ups'],['list/W01','Walk close-ups']])+
 searchable([...masters,...shots],['Opening','Gate','Walk','Hall','Closing'],x=>{
 const isM=x.id[0]==='M'
 return '<div class="shot"><div><small>'+x.id+' &nbsp; · &nbsp; '+(isM?'Master plan':x.lens+' mm')+'</small><h3>'+esc(x.subject)+'</h3><p>'+esc(x.beat)+'</p><small>'+x.cue+' · '+x.frames+' frames</small>'+(isM?details('Coverage note','<p>'+esc(x.detail)+'</p>'):links(x.id))+'</div>'+vid(x.id,'Blender playblast',x.id,'')+img(x.id,'First frame · '+x.id)+'</div>'})
}
function platePage(){
 const titles={Approach:'Outside the gate',Court:'Main courtyard',Inner:'Inner courtyard',Threshold:'Closer views'}
 return navLinks(Object.entries(titles).map(([a,b])=>['plates/'+a,b]))+Object.entries(titles).map(([key,label])=>'<div id="'+key+'">'+section(label)+(key==='Threshold'?'<p>Move the camera under the arch or open the hall doors and the visible space changes. These shots needed their own geometry.</p>':'<p>The Blender view fixes perspective. Two shared samples guide the stone and autumn leaves.</p>'+pics([['comp-Masonry','Masonry · surface and color'],['comp-Canopy','Canopy · fall foliage']],'thumbs'))+
 plates.filter(p=>p[0]===key).map(([zone,d,a,b,rr,prompt])=>'<div class="packet"><h3>'+({N:'North',S:'South',W:'West',E:'East',gate:'Gate · close approach',hall:'Great Hall · doors open'}[d])+'</h3>'+pics([[a,'01 · Blender geometry'],[b,'02 · Finished background plate']])+'<p>Inputs in order &nbsp; '+[a.replace('geometry',''),...rr.map(r=>r[0])].join(' &nbsp; → &nbsp; ')+'</p>'+details('Reference images and saved prompt',refs([['Geometry',a],...rr])+copy(prompt))+'</div>').join('')+'</div>').join('')
}
function packets(video){
 return '<p>19 exterior shots &nbsp; · &nbsp; '+(video?'LTX 2.5 takes with their original audio. Play the guide separately.':'Sunburst 2.6 · 4K source stills. The images here are classroom previews.')+'</p>'+navLinks([[route+'/G-A','Gate'],[route+'/G-E','Tobias · G-E'],[route+'/W01','Walk'],[route+'/W09','Linney · W09']])+searchable(shots,['Gate','Walk'],x=>{
 const k=x.id
 const title='<div class="packet"><small>'+k+' &nbsp; / &nbsp; '+x.lens+' mm &nbsp; / &nbsp; '+x.frames+' frames</small><h3>'+esc(x.beat)+'</h3>'
 if(!video)return title+pics([['still'+k+'b','Blender · approved pose and framing'],['still'+k,'Finished first frame · '+x.source]])+x.images.map(({files,prompt},j)=>'<p><b>'+(j?'Depth-of-field revision':'Image inputs')+'</b> &nbsp; '+files.map(([n])=>esc(n)).join(' · ')+'</p>'+details('View '+files.length+' references in order and the saved prompt',refs(files)+copy(prompt))).join('')+links(k)+'</div>'
 const r=x.refnames.map(n=>[n,'ref-'+n.split('.')[0]])
 return title+group([img('still'+k,'01 · Final first frame'),vid(k,'02 · Blender playblast',k,''),vid('take-'+k,'03 · Returned LTX take with native audio','still'+k,'')],'trio')+
 '<div class="audioBox"><div>'+audio('demo/'+k+'.m4a','Guide audio for '+k)+'<p><b>Guide audio</b> · '+(x.dialogue?esc(x.dialogue):'Listening or voiceover. Check who is speaking off screen.')+'</p></div>'+refs(r)+'</div>'+details('Saved video prompt',copy(x.prompt))+links(k)+'</div>'
 })
}
function home(){
 const flow=(start,end,cls='')=>'<div class="flow '+cls+'">'+pages.slice(start,end).map(([id,label],i)=>'<a class="bubble" href="#'+id+'"><span>'+(cls?String.fromCharCode(65+i):String(i+1).padStart(2,'0'))+'</span>'+label+'</a>').join('')+'</div>'
 return '<div class="home"><h1>Prework <i>/ Before you begin</i></h1>'+flow(0,3,'pre')+'<h2>The Blender Method</h2>'+flow(3,11)+'</div>'
}
let route,idx,images=[],imageIndex
function filter(){
 const term=$('#search').value.toLowerCase().trim(),category=$('.filters .active').dataset.group
 let n=0
 document.querySelectorAll('#results article').forEach(el=>{
 el.hidden=!(el.dataset.text.includes(term)&&(category==='All'||category===el.dataset.cat));if(!el.hidden)n++
 })
 $('#count').textContent=n?n+' shot'+(n===1?'':'s'):'No matches'
}
function render(){
 if(modal.open)modal.close()
 const [id,anchor]=location.hash.slice(1).split('/')
 idx=pages.findIndex(x=>x[0]===id);route=id
 document.title=(idx<0?'The Blender Method':pages[idx][1])+' · Dominika Best'
 if(idx<0)app.innerHTML=home()
 else{
 const [,label,title,lead,task,body]=pages[idx]
 const prev=pages[idx-1],next=pages[idx+1]
 const back=prev?'<a href="#'+prev[0]+'">← '+prev[1]+'</a>':'<a href="#home">← All steps</a>'
 const ahead=next?'<a href="#'+next[0]+'">'+next[1]+' →</a>':'<a href="#home">All steps →</a>'
 app.innerHTML='<div class="bar">'+back+'<span class="tag">'+(idx<3?'Prework '+String.fromCharCode(65+idx):'Step '+(idx-2)+' / 8')+'</span>'+ahead+'</div><h1>'+title+'</h1><p class="intro">'+lead+'</p>'+details('Student prompt · '+label,copy(task),'prompt')+body()+'<footer>'+back+ahead+'</footer>'
 if($('#search'))$('#search').oninput=filter
 }
 scrollTo(0,0)
 if(anchor)requestAnimationFrame(()=>document.getElementById(anchor)?.scrollIntoView())
}
function show(i){
 imageIndex=(i+images.length)%images.length
 const im=images[imageIndex]
 $('#screen').replaceChildren(new Image())
 $('#screen img').src=im.src;$('#screen img').alt=im.alt
 $('#caption').textContent=im.alt
 $('#prev').hidden=$('#next').hidden=images.length<2
 if(!modal.open)modal.showModal()
}
document.addEventListener('play',e=>document.querySelectorAll('audio,video').forEach(v=>{if(v!==e.target)v.pause()}),true)
document.addEventListener('click',async e=>{
 const b=e.target.closest('button,a');if(!b)return
 if(b.matches('.copy')){
  const pre=b.previousElementSibling
  try{await navigator.clipboard.writeText(pre.textContent);b.textContent='Copied'}catch{const r=document.createRange();r.selectNodeContents(pre);getSelection().removeAllRanges();getSelection().addRange(r);b.textContent='Text selected · press ⌘C or Ctrl+C'}
  setTimeout(()=>b.textContent='Copy prompt',2200)
 }
 if(b.matches('.zoom')){
 document.querySelectorAll('audio,video').forEach(v=>v.pause())
 images=[...b.closest('figure').parentElement.querySelectorAll('.zoom img')].filter(x=>x.getClientRects().length);show(images.indexOf(b.querySelector('img')))
 }
 if(b.dataset.group){$('.filters .active').classList.remove('active');b.classList.add('active');filter();$('.filters').scrollIntoView()}
 if(b.matches('a')&&b.hash===location.hash){e.preventDefault();render()}
})
$('#film').onclick=()=>{images=[];$('#prev').hidden=$('#next').hidden=true;$('#caption').textContent='Morrigan Academy · Episode 1 · Blender screening';$('#screen').innerHTML='<video autoplay controls playsinline src="episode.mp4"></video>';modal.showModal()}
modal.onclose=()=>$('#screen').replaceChildren()
$('.close').onclick=()=>modal.close()
$('#prev').onclick=()=>show(imageIndex-1);$('#next').onclick=()=>show(imageIndex+1)
modal.onclick=e=>{if(e.target===modal)modal.close()}
document.addEventListener('keydown',e=>{
 if(e.altKey||e.metaKey||e.ctrlKey||e.target.closest('input,textarea,audio,video'))return
 let d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!d)return
 if(modal.open){if(images.length)show(imageIndex+d);return}
 location.hash=pages[idx+d]?.[0]||'home'
})
addEventListener('hashchange',render);render()
