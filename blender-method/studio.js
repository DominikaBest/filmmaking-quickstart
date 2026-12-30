const $=s=>document.querySelector(s),app=$('#app'),modal=$('#viewer')
const {shots,masters,plates,houses,book}=examples
const shotLabels={Master:'Master Shot',Crane:'Crane Shot',Faces:'Close-ups & Reactions'}
for(const x of masters)x.subject=shotLabels[x.subject]||x.subject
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
['connect','Connect AI to Blender','Connect your AI assistant to Blender','Choose the route that fits your setup. Both start with the same quick test.',
'Before we build anything, tell me whether you can inspect a live Blender session, run Blender locally on a saved file or only review what I share. Verify your access by reporting the active object and frame. Do not change the scene. If you cannot inspect it, tell me what I need to provide.',connect],
['script','Script','Whose scene is this?','Linney arrives at the academy expecting to fight for her place. The surprise is that someone she barely knows stands up for her.',
'Read my scene. Name the viewpoint character, what they expect at the start and what changes by the end. Keep my dialogue intact. Mark each spoken line, voiceover and silent reaction separately. Give me a numbered recording list and the physical actions the audience must see. Wait for my approval before planning cameras.',
()=>section('The gate scene','An adapted excerpt from Episode 1. Read it aloud once, then read just the action.')+'<pre class="script">'+esc(examples.scene)+'</pre>'+section('Whose choice do we watch?','Tobias makes the choice. Linney feels the surprise. If we stay on his face while he speaks, we miss both his crossing and what it means to her.')+pics([['stillG-Eb','Tobias interrupts Celestia.'],['stillG-Fb','Linney hears an unexpected ally.']])],
['voices','Voices · ElevenLabs','Record the voices first','Listen without the picture. At what word would you turn to look at Tobias?',
'Prepare my approved script for ElevenLabs. Keep original takes and export each selected line as its own numbered WAV, including voiceover. A shot may contain only part of a line. List the cue ID, character, exact spoken words and a separate performance note. Keep voiceover and dialogue distinct. After I provide the chosen takes, assemble a dialogue-only guide and a cue sheet at 24 fps. Measure the recordings. Preserve breaths and meaningful pauses. Flag clipped words. Export a WAV and state its start frame.',
voiceLesson],
['visuals','Set comps & visuals','Which parts of the reference belong in our set?','One photo can tell us how the roof is built. Another can tell us how small a student should look under it.',
'Sort my visual references into architecture, human scale, materials, light and season. Identify the details to borrow from each reference and the details to leave out. Separate photographs, film comparisons and AI concepts. Give me one design brief, the missing reverse views and a list of unresolved choices. Do not generate yet.',visuals],
['set','Build the 3D set','Build a set the actors can walk through','Follow the same route from the road, through the gate and across the court. Check the view in both directions.',
'Inspect the approved set references. In Blender, use meters. Start with a floor plan and a human figure. Block the masses, entrances and traversable route. Give me eye-level views from the approach, threshold and reverse, plus an overhead. Save a version. After approval add piers, arches, recesses, trees and door depth without moving camera marks. Render matched before and after frames.',buildSet],
['actors','Block the scene with actors','From three blobs to a moving crowd','Who is on Linney’s side? Watch where Tobias stands before you hear what he says.',
'Use the approved set, character sheets and dialogue WAV. Place clothed actors with hands, feet and correct proportions. Show me their starting positions before animation. Start Tobias beside Celestia. During her warning he crosses to Linney. Give Linney a surprised look. Add Winchester and two students inside the court, then small moving groups. Keep the path clear. Make one continuous master playblast with dialogue, a frame counter and an overhead view. Stop for notes.',actors],
['master','Create the master shot','What motivates the camera move?','First let the bird lead us to Linney. Then let the change in allegiance and the walk into the academy lead the camera.',
'Keep our approved blocking and dialogue. Create a smooth, uninterrupted master camera in Blender. Specify a starting frame, a reason for the camera to move and where it settles. Ease the crane through the turn. Keep the actors walking naturally and protect eyelines. Render a numbered playblast with guide audio, plus the opening, midpoint and final frame. Flag any hidden action before adding cuts.',
()=>section('01 · Follow the crow','The crow leaves the gargoyle, returns to the frame and draws us down to a small figure against a vast school.')+vid('crow','M02 · Revised Blender camera, v37 · 15 seconds','crow1')+details('Compare the generated crane move',vid('crowfinal','M02 · Generated result','setcrowA'))+section('02 · Come around the trio','Watch the moment the camera can see Linney’s face again. The turn lets us cross the line without losing our bearings.')+vid('swing','Academy gate · Blender crane v09','swing5')+section('03 · Walk and talk','Linney keeps pace. Nobody cuts between them. Look for the wave that gives her a reason to comment on how many people he knows.')+vid('walk','Courtyard to the hall · walking master v08','walk13')],
['close','Direct the close-ups','Cut to the person who feels it','Hold the master when the audience needs to see a choice. Cut closer when we need to see what that choice costs.',
'Work from a copy of the approved master. Keep the dialogue, actor marks and original camera. Add separate cameras for speakers, listeners and the two-shot. Use the rule of thirds, matching eyelines and clear angle changes. Keep a shoulder and hair in the foreground for over-the-shoulder shots. Return to the master before Tobias crosses. Cut the close-ups into the guide and show me a single synced preview.',closeups],
['list','Create the shot list','Episode 1 shot list','Read down the list or jump to a shot. The M clips show the master rehearsal. Planned coverage shows where we’d cut closer. The G and W clips show the individual camera angles.',
'Read my approved Blender masters and coverage edit. Preserve existing IDs. Export a shot list grouped by scene with ID, action, shot type, specific coverage in cut order (framing, character and cue), source version, in frame, exclusive out frame, frame rate, first-frame still and matching playblast. Keep overlapping master handles separate from cut durations. Flag missing media and mismatched frame rates. Do not invent timecodes.',shotList],
['plates','Background plates','Which wall is behind the actor?','The camera determines the background. Compare each empty Blender view with the finished plate before placing a character.',
'For the exterior approach, main court and inner court, render empty north, south, east and west views from the approved Blender geometry. Preserve camera height, lens, perspective and door positions. Use the masonry and canopy references for surface and season. Add closer views of the gate and the open hall. Show each geometry frame beside its clean plate and list the exact inputs in order.',platePage],
['image','Create image asset folders','Build the first finished frame','One folder per shot. The Blender frame controls the pose and camera. The other images supply the set, identity, costume, props and lens treatment.',
'Prepare one still-image folder per approved shot. Include the exact Blender frame, empty geometry, correct directional plate, character and costume references, props, magic and lens examples. Label the role of every reference in upload order. Preserve body direction and eyelines. Write a 4K image prompt and show me a contact sheet for approval. Do not submit a render.',()=>packets(false)],
['video','Create video asset folders','From the still to the performance','Compare the guide and returned take separately. Start with Tobias in G-E. Does the pause after Celestia’s name still fit the edit?',
'Build one video folder per approved shot with the final first frame, Blender motion preview, character sheets, prop references, guide WAV, cue sheet and performance prompt. Identify who speaks and who only listens. Keep voiceover off the lips. Preserve native picture and sound together on returned takes. Check lip sync, eyeline, action and handles against the playblast. Report differences before queuing or editing.',()=>packets(true)]]
function connect(){
return '<p>Install <a href="https://www.blender.org/download/">Blender</a> and open a new General scene. Select the cube, press F2 and name it <b>GateTest</b>. Set the frame to <b>37</b>. Save as <b>WorkshopTest.blend</b> in a new Workshop folder.</p>'+
'<div class="pair routes"><div><small>Option 1 · Live scene</small><h3>Higgsfield Bridge</h3><p>Use this when you want the assistant to see changes in the Blender window as you work.</p><a href="#connect/live">Set up the Bridge ↓</a></div><div><small>Option 2 · Saved file</small><h3>Without Higgsfield</h3><p>Work from a saved .blend file with a local assistant, or run the supplied script inside Blender yourself.</p><a href="#connect/local">Use Blender Python ↓</a></div></div>'+
'<div id="live">'+section('01 · Higgsfield Bridge')+
'<ol><li>On Mac or Windows, use Blender 5.1 or later. Download the <a href="https://higgsfield.ai/plugins/blender">Higgsfield add-on</a> and leave the ZIP intact.</li><li>In Blender, go to <b>Edit → Preferences → Add-ons</b>. Open the top-right menu, choose <b>Install from Disk</b>, select the ZIP and enable Higgsfield. Sign in from the viewport and leave Blender open.</li><li>In an AI client that supports remote MCP servers, add a custom connector named <b>Higgsfield Bridge</b>. Enter the URL below and complete sign-in. The standard Higgsfield generation connector handles a different job.</li></ol>'+
copy('https://bridge.higgsfield.ai/mcp','Copy Bridge URL')+
details('Codex CLI · optional setup','<p>If the codex command is installed, run the first command in Terminal. Complete sign-in when prompted. If authorization is still needed, run the second command. Open a new Codex session.</p>'+copy('codex mcp add higgsfield_bridge --url https://bridge.higgsfield.ai/mcp','Copy command')+copy('codex mcp login higgsfield_bridge','Copy command')+'<p>If Terminal cannot find codex, use a client with connector settings or use the saved-file option below.</p>')+
'<h3>Test the live connection</h3>'+copy('Use Higgsfield Bridge to inspect my current Blender scene without changing it. Report the active object, scene name and current frame. If you cannot read them, stop and tell me what is unavailable.')+
'<p>Look for <b>GateTest</b> at frame <b>37</b>. Move to a different frame without saving. Ask again without giving away the new number. A live connection should follow the change.</p><a href="https://higgsfield.ai/blog/higgsfield-blender-plugin">Higgsfield installation and Bridge guide ↗</a></div>'+
'<div id="local">'+section('02 · Without Higgsfield','Blender includes Python. A local assistant such as Codex can launch Blender in the background and inspect a saved file. This route needs no bridge or MCP server.')+
'<ol><li>Save the scene. <a href="./check_scene.py" download>Download check_scene.py</a> into the same Workshop folder as WorkshopTest.blend. Open the script in a text editor to review it.</li><li>Open Workshop in a local assistant with permission to read that folder and run Blender. Give it this prompt.</li></ol>'+
copy('Inspect check_scene.py. If it only reports scene information, use the installed Blender executable to open WorkshopTest.blend in a separate background process with automatic scripts disabled. Run check_scene.py and show me the actual output. Leave my file and open Blender window untouched. Stop if you cannot run Blender.')+
'<p>The report should include <b>GateTest</b> and frame <b>37</b>. Save again before each new check. For edits, ask for a versioned copy and a playblast to review.</p>'+
details('Terminal commands for Mac and Windows','<p>Run from the Workshop folder. Adjust the Blender path to match your installation.</p><b>Mac · Terminal</b>'+copy('/Applications/Blender.app/Contents/MacOS/Blender --background --factory-startup --disable-autoexec WorkshopTest.blend --python-exit-code 1 --python check_scene.py','Copy Mac command')+'<p><b>Windows · PowerShell</b></p>'+copy('&amp; "C:/Program Files/Blender Foundation/Blender 5.2/blender.exe" --background --factory-startup --disable-autoexec WorkshopTest.blend --python-exit-code 1 --python check_scene.py'.replace('&amp;','&'),'Copy Windows command'))+
details('Only have a chat window?','<p>In Blender, switch to <b>Scripting</b>. In the Text Editor choose <b>Open</b>, select check_scene.py, review it and click <b>Run Script</b>. Share a screenshot of the report with your assistant. You run each reviewed script yourself on this route.</p>'+copy('Read my scene report and screenshot. Give me one short Blender Python script to create a floor and doorway for a blocking test. Explain each change first. Do not save, delete objects or overwrite files. Tell me what to look for after I run it.'))+
'<p><a href="https://docs.blender.org/manual/en/latest/advanced/command_line/arguments.html">Blender command-line reference ↗</a></p></div>'
}
function voiceLesson(){
return section('01 · Keep a file for each line','We recorded the gate exchange together in ElevenLabs. We kept the original take and split the performance into editable cues. Across Episode 1, that gave us 91 numbered dialogue and voiceover WAVs.')+
'<p>Source take &nbsp; <b>A1E01_S1_GATE_take1.wav</b></p>'+
group([['E01v09_10_TOBIAS.wav','“Celestia, put the wand down. She’s just trying to get to the hall.”'],['E01v09_11_CELESTIA.wav','“Stay out of this, Tobias.”']].map(([file,line])=>'<div><b>'+file+'</b><p>'+line+'</p>'+audio('demo/'+file,file)+'</div>'),'pair routes')+
section('02 · Build the conversation','Choose a consistent ElevenLabs voice for each character. Save the original takes. If a take contains several lines, split it at natural breaks and keep a little room at each end. Give every cue its own ID, speaker and take number. Mark inner thoughts as voiceover.')+
'<p>In Resolve, adjust the gaps between the lines. Keep the pause where Linney realizes someone has taken her side. Export the approved guide and place it in Blender’s Video Sequencer at the correct start frame. Mark the turns and reactions at 24 fps.</p>'+
audio('gate-dialogue.m4a','Gate v09 · edited conversation')+'<p>Gate v09 · 19.5 seconds from the rehearsal. Listen before you open the picture.</p>'+details('Watch the same exchange with blocking',vid(...gate[2]))+
section('03 · Export a guide for each shot','One line can continue across several shots. G-E stays on Tobias for 46 frames, about 1.92 seconds. Then we cut to Linney listening. The shot folder contains only that window of the timed guide.')+
audio('demo/G-E.m4a','G-E · shot guide')+'<p><b>G-E/dialogue.wav</b> · Compare this short excerpt with the complete Tobias line above. Keep the full line on the edit timeline. When a generated performance comes back, check its own audio against its lips before making a cut.</p>'+navLinks([['video/G-E','Watch the returned G-E take →']])
}

function visuals(){
 const houseRows=houses.map(([name,inputs])=>{
 const title=name.slice(6).replaceAll('_',' ').replace('MASTER','').replaceAll('-',' ')
 return '<div>'+img(name,title)+details('Inputs',inputs.map(label=>{
 const key=Object.keys(book).find(k=>book[k]===label)
 return key?img(key,label):'<div>'+esc(label)+'</div>'
 }).join(''))+'</div>'})
 return navLinks([['visuals/academy','Morrigan'],['visuals/house','Nantucket'],['visuals/listing','Listing photos']])+
 '<div id="academy">'+section('Morrigan Academy · the Great Hall','We liked the size of the crowd in the film comparison. Yale gave us the architecture. Keeping those decisions separate stopped the hall from becoming a replica.')+
 pics([['potter','Harry Potter · compare the height of the people to the doors and the width of the aisle.'],['yale','Yale Commons · look at the timber roof, tall side windows and hanging lights.']],'pair comp')+
 section('Our AI designs','Follow the arches and the direction of daylight from one view to the next.')+
 pics([['setref1','Gatehouse · entrance and towers'],['setref2','Academy · autumn courtyard'],['hallN','Great Hall · north plate'],['hallE','Great Hall · east plate'],['hallS','Great Hall · south plate'],['hallW','Great Hall · west plate']])+'</div>'+
 '<div id="house">'+section('Nantucket · Bend House','For Catch My Wish we took the asymmetry of the summer house into a winter setting. Watch the shape of the roof and the distance between the buildings.')+
 pics([['listing03','Listing 03 · driveway and offset buildings'],['house-S01_EXT_N_compound-high_MASTER_v02','AI plate · the winter compound'],['listing17','Listing 17 · the entrance at dusk'],['house-S01_EXT_N_house-front_MASTER_v03','AI plate · revised front elevation'],['listing14','Listing 14 · sidelights and foyer'],['house-S01_EXT_N_door-close_MASTER_v02','AI plate · the front step']])+
 details('All '+houses.length+' AI house plates and their inputs',group(houseRows,'grid'))+'</div>'+
 '<div id="listing">'+section('Nantucket listing references','The Berkeley Avenue listing on Nantucket. Open any photo to compare the building, rooms, entrances and sightlines.')+
 pics(Object.keys(book).filter(k=>k.startsWith('listing')).map(k=>[k,'Berkeley · '+k.slice(-2)]),'thumbs')+'</div>'
}
const stages=[
['Masses','Where can Linney walk?','The path enters through a real opening. We can already see where the hall sits beyond the gate.','Block the main volumes in meters. Cut a walkable arch all the way through the gatehouse. Place the hall at the far end of the route. Leave the walls plain. Show me an overhead and a view at walking height.'],
['Rooflines','What tells us the size of the school?','Side buildings now enclose the court. The changing roof heights separate the foreground from the buildings behind it.','Add the buildings on either side and the distant roofline. Keep the gate opening and camera fixed. Show the silhouette against the sky before adding any windows.'],
['Towers','How do we find the entrance?','Two vertical shafts frame the gate. The projecting central bay makes the entrance readable from the road.','Frame the passage with two towers and the central bay. Leave the windows simple. Show me a figure at the threshold so I can judge the scale.'],
['Windows','What makes the building feel inhabited?','Look at how the window rows establish floors. The upper tower shapes change the silhouette.','Establish floor heights with repeated window bays. Add the top sections of the towers. Check that windows align from the front and from an oblique angle.'],
['Stonework','Which details survive the camera move?','Look along the ground floor. The repeated cloister arches, slender columns and recessed stone trim break up the flat walls.','Add the open galleries, recessed portals, stone ribs and tracery visible in the approved view. Keep the arch clear. Show the same frame before and after the detail pass.'],
['Grounds','Can the camera still see the entrance?','Trees frame the gate. Check the approach again because a canopy can hide the building or the crow as the camera comes down.','Add the autumn trees in a separate collection. Check the crow perch, reveal and landing. Flag obstructions before changing the blocking or the camera. Return an empty geometry frame for the plate.']
]
const castStages=[
['Blobs','Who owns the doorway?','Linney is blue. Celestia stands in ivory across her path. Tobias, in teal, starts beside Celestia. Even three blobs can make Linney look outnumbered.','Place three upright ovals with heads and small noses for facing direction. Put Linney outside the gate, Celestia across her path and Tobias beside Celestia. Show the three full figures in one locked view. Save their floor marks.'],
['Arms & legs','Can you read the gesture?','Look at the space between Linney’s raised arm and her body. Even with the magic hidden, you can see where she stops the threat. Check that both feet meet the ground.','Keep the camera and floor marks. Give each figure a torso, head and limbs with movable shoulders, elbows, hips and knees. Pose Linney raising her free hand. Show me the silhouette with costumes and effects hidden.'],
['Costumes','Which hand is free?','The case occupies Linney’s left hand. Her right hand raises the shield. Check the wand, the cuffs and the way the hair frames each turn before moving the camera.','Match the character sheets for height, hair, robe shape and color. Attach the suitcase to Linney’s left hand and the wand to Celestia’s hand. Check the shield against Linney’s right palm. Render the same angle.'],
['Witnesses','Who can see the confrontation?','Now look into the courtyard. The two students have their backs to us. Winchester faces them, so a turn of his head can tell us he has noticed Linney.','Frame the court from inside the arch. Arrange Winchester and two students in a triangle to the right. Keep Winchester’s face visible between them and leave the route through the gate clear.'],
['Student groups','Where can Linney walk?','Follow the open path down the middle. We placed 19 students across the court, including the two with Winchester. The small groups leave enough room for Tobias to walk beside Linney.','Keep the witness triangle. Add pairs and trios at different depths in the courtyard. Face each student toward a partner. Keep the doorway clear. Show a still from the same position before animating anyone.'],
['Movement','Who speaks and who listens?','Play the silent clip. Watch Winchester’s group on the right. At six seconds we move closer to another group. Watch how the students turn and leave at different times.','Give every group a task. Stagger the speaker’s gesture, the listener’s nod and the third student’s shift of weight. Send one group toward the hall in sequence. Render a locked wide and a closer playback so I can check the timing.']
]
function updateStage(i){
 const cast=route==='actors'
 const [name,q,why,task]=(cast?castStages:stages)[i]
 document.querySelectorAll('#stageTabs button').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
 $('#stageView').innerHTML=(cast&&i===5?vid('actor-motion','6 / 6 · Courtyard movement · two silent excerpts','actor-5','full'):img((cast?'actor-':'stage')+(i+1),(i+1)+' / 6 · '+name,'full'))+'<div aria-live="polite"><h3>'+q+'</h3><p>'+why+'</p>'+details('Prompt for this pass',copy(task))+'</div>'
}
function buildSet(){
return section('Build the gate in six passes','Select a layer to see what it adds. These teaching views use one fixed camera and the saved Morrigan model. We switched collections on in stages to make the changes easy to see.')+
'<div id="stageTabs" role="group" aria-label="Construction pass">'+stages.map(([n],i)=>'<button data-pass="'+i+'">'+(i+1)+' · '+n+'</button>').join('')+'</div><div id="stageView"></div>'+
section('From the original production files','The aerial answers one question. Can we get from the road to the Great Hall? The first-person view answers another. Can we actually see the route?')+
pics([['plan','The plan · trace the route from the gate to the hall.'],['set-check_aerial','Early aerial · compare the two courts and the size of the buildings.']],'pair comp')+
section('01 · Get the camera through the arch','The first wide angle landed inside a wall. Compare the same frame number across three saved camera tests. Before dressing a set, check where the lens can fit.')+
pics([['set-v1COV_A1_wide__0500','First test · the wall fills the frame.'],['set-v1fix2_COV_A1_wide__0500','Revised position · the arch becomes visible.'],['set-v2COV_A1_wide__0500','Next setup · check the figures in the opening.']],'trio tall')+
details('Prompt for the camera test',copy('Keep the actor marks fixed. Render the gate wide at frame 500. If the wall blocks the lens, move the camera into clear space and render the same frame again. Show the overhead with the camera position marked.'))+
section('02 · Walk through and look back','Check the passage from both sides before choosing where the students stand.')+
pics([['setApproach','Approaching the gate'],['setPassage','Beneath the arch'],['setReverse','Reverse from the courtyard']],'trio')+
section('03 · Compare against the reference','The question changed from “Can we walk through it?” to “Does this feel like our academy?” Look at the window above the hall doors and the stonework at ground level.')+
pics([['setref1','Gatehouse · design reference'],['setref2','Courtyard · design reference']])+
['Gate','Court','Hall'].map(k=>pics([['before'+k,k+' · simpler geometry'],['after'+k,k+' · revised geometry']])).join('')+
section('04 · Check the moving camera','A front elevation hides problems that only show up in motion. Use the same frame on both passes to judge how much of the architecture the shot actually sees.')+
pics([['set-baseM02-0215','M02 frame 215 · early geometry'],['set-detailM02-0215','Frame 215 · revised skyline'],['set-baseM02-0312','M02 frame 312 · early approach'],['set-detailM02-0312','Frame 312 · revised galleries']])+
details('Prompt for the moving camera',copy('Render identical frames from the earlier and revised campus with the original camera and lens. Compare the silhouette, ground-floor arches and depth behind the gate. Flag anything that changes screen direction.'))+
section('05 · Save the empty views','Before adding actors, save the two viewpoints that need more depth than a flat wall can give us.')+pics([['gateframe','Looking through the gate'],['hallframe','Open hall doors with the room beyond']])
}
function actors(){
return '<div id="stageTabs" role="group" aria-label="Actor pass">'+castStages.map(([n],i)=>'<button data-pass="'+i+'">'+(i+1)+' · '+n+'</button>').join('')+'</div><div id="stageView"></div><p><small>Teaching views rebuilt from the v35 gate scene. The first two simplify the finished actors. The movement clip uses the saved animation.</small></p>'+
section('01 · Cast the foreground','Linney carries the case in her left hand. Celestia owns the doorway. Tobias begins close enough to look like her ally.')+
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
 return '<div class="filters"><input type="search" id="search" placeholder="Find a shot or character" aria-label="Find a shot or character">'+['All',...buttons].map((a,i)=>'<button class="'+(i?'':'active')+'" data-group="'+a+'">'+a+'</button>').join('')+'<span id="count">'+data.length+' shots</span></div><div id="results">'+data.map(x=>'<article id="'+x.id+'" data-cat="'+(x.id.startsWith('M')?mf(x.id):x.id.startsWith('W')?'Walk':'Gate')+'" data-text="'+esc([x.id,x.beat,x.subject,route==='list'?coverage[x.id]:''].join(' ').toLowerCase())+'">'+html(x)+'</article>').join('')+'</div>'
}
const coverage={
 "M01": "Tight two-shot → OTS CU of Cassius → reverse CU of Linney → hold the two-shot before the crow.",
 "M02": "Wide aerial reveal → descend toward Linney. Keep her small against the gatehouse.",
 "M03": "Wide at the threshold → OTS past Celestia as Linney approaches → wide on the raised wand.",
 "M04": "CU of Linney starting her challenge → reverse CU of Celestia on “way.” Hold for her refusal.",
 "M05": "CU of Celestia delivering the insult → reverse CU of Linney listening, then answering.",
 "M06": "OTS past Linney to Tobias → Linney reaction CU → wide for his crossing → tight two-shot of the new allies.",
 "M07": "Celestia CU → medium of Winchester → wide for her exit → OTS on Tobias → Linney reaction CU.",
 "M08": "Moving two-shot through the arch → frontal two-shot as Linney matches Tobias’s pace.",
 "M09": "Walking two-shot → CU of Tobias explaining the wards → Linney CU for her sideways glance and question.",
 "M10": "Full two-shot as Linney slows → CU of Linney asking about the test.",
 "M11": "Medium two-shot to show the gap → Linney CU → reverse CU of Tobias reassuring her.",
 "M12": "CU of Linney listening. Let Tobias finish speaking off camera.",
 "M13": "Medium two-shot with both arms visible → insert of their linked arms → Linney reaction CU.",
 "M14": "Continuous moving two-shot → wide reveal of the steps → swing around Tobias to favor Linney.",
 "M15": "Medium two-shot at the steps → Tobias CU → reverse CU of Linney meeting his look.",
 "M16": "Frontal two-shot → widen to a three-shot at the doors → Kyra CU on Linney’s eyeline.",
 "M17": "Moving three-shot with Kyra leading → wide showing both groups and the space between them.",
 "M18": "Wide of the heirs → Linney CU → Cassius reverse CU → insert of silver in Linney’s hand.",
 "M19": "Cassius CU → Vivienne CU following his gaze → Linney CU. Keep Kyra speaking off camera.",
 "M20": "Wide across the hall → medium single of Winchester as he addresses the room.",
 "M21": "Medium on Winchester → wide back to the students → Vivienne reaction CU before she moves.",
 "M22": "Wide tracking Vivienne’s crossing → medium of Linney flanked by her friends → Linney CU.",
 "M23": "OTS on Vivienne → reverse CU of Linney listening → Tobias CU → Vivienne CU on her reply.",
 "M24": "Vivienne CU for the accusation → hold Linney’s reaction CU through the end of the line.",
 "M25": "Linney CU defending Tobias → reverse CU of Vivienne catching the glance.",
 "M26": "OTS past Linney to Vivienne → Linney CU. Hold the change in her expression before the shield.",
 "M27": "Wide two-shot for the shield → Cassius reaction CU. Keep him with the heirs.",
 "M28": "Linney CU holding firm → Vivienne CU as her fangs show → Cassius CU as he decides to move.",
 "M29": "Wide for Cassius’s approach → three-shot as Vivienne backs off → low OTS toward Cassius from Linney’s height.",
 "M30": "Medium two-shot as he starts to leave → Cassius CU on the stop → reverse CU of Linney.",
 "M31": "Linney CU looking up → Cassius CU looking down. Hold his surprise.",
 "M32": "Linney CU as she pushes back → Cassius reaction CU before her line ends.",
 "M33": "Tight two-shot → alternating CUs on the family reference. Optional witness CU if it adds pressure.",
 "M34": "Linney CU holding his gaze → Cassius CU as he takes it in.",
 "M35": "Cassius CU on the question → Linney CU on her answer. Match the opposing eyelines.",
 "M36": "Tight two-shot as he closes the gap → Cassius ECU → Linney ECU. Hold each look an extra second.",
 "M37": "Hold Linney’s ECU → medium two-shot as they step apart for the Warden’s Circle offer → Linney reaction CU.",
 "M38": "Wide on Linney leaving with her friends → medium of Cassius and Dorian → hold Cassius in CU.",
 "M39": "Wide group shot for the heirs regrouping. Keep everyone in frame until they exit together.",
 "M40": "Wide from inside the room → medium two-shot at the door → Linney CU → Tobias’s answering nod in CU.",
 "M41": "Linney CU looking down → insert of the photograph → return to Linney’s CU.",
 "M42": "Medium on Linney reaching → insert of the seal → wide of the corridor through the fade.",
 "G-A": "OTS past Celestia. Linney walks from a distant full figure into a CU.",
 "G-B": "CU of Linney facing right. Cut away before the last word.",
 "G-C": "Reverse CU of Celestia facing left. Hold from listening into her reply.",
 "G-D": "CU of Linney looking right through the edge of the shield.",
 "G-E": "OTS CU of Tobias over Linney’s right shoulder, with the shield in the foreground.",
 "G-F": "Reaction CU of Linney shifting her attention to Tobias.",
 "G-G": "CU of Celestia turning her eyes toward Winchester.",
 "G-H": "OTS CU of Tobias past Linney’s hair and shoulder.",
 "G-I": "Reaction CU of Linney taking in the welcome.",
 "G-J": "CU of Linney listening. Stay on her as she gives her name.",
 "W01": "CU of Linney looking left with the edge of Tobias’s shoulder in frame.",
 "W02": "CU of Linney on the right with the gate behind her.",
 "W03": "CU of Linney facing left as she talks about passing the test.",
 "W04": "Reverse CU of Tobias on the left, looking right.",
 "W05": "CU of Linney on the right. Hold the hesitation before her apology.",
 "W06": "CU of Linney returning her gaze to Tobias.",
 "W07": "Profile CU of Tobias facing right, with looking room ahead of him.",
 "W08": "CU of Linney looking left. Keep the shot through “I am planning to.”",
 "W09": "Reaction CU of Linney scanning side to side at eye level before Tobias asks who she’s looking for."
}
function shotList(){
 return '<p class="shotKey"><b>CU</b> Close-up &nbsp; · &nbsp; <b>ECU</b> Extreme close-up &nbsp; · &nbsp; <b>OTS</b> Over the shoulder &nbsp; · &nbsp; <b>→</b> Next framing</p><p><b>M01–M42</b> &nbsp; The original episode master plan, cut from the v41 screening with the position map. Adjacent windows overlap. <b>G-A–G-J</b> and <b>W01–W09</b> are the later gate and walk close-ups on the v35 edit clock. Timecodes read minutes, seconds and frames at 24 fps.</p>'+navLinks([['list/M01','Master plan'],['list/M17','Great Hall'],['list/G-A','Gate close-ups'],['list/W01','Walk close-ups']])+
 searchable([...masters,...shots],['Opening','Gate','Walk','Hall','Closing'],x=>{
 const isM=x.id[0]==='M'
 return '<div class="shot"><div><small>'+x.id+' &nbsp; · &nbsp; '+(isM?'Master plan':x.lens+' mm')+'</small><h3>'+esc(x.subject)+'</h3><p>'+esc(x.beat)+'</p><p class="coverage"><strong>'+(isM?'Planned coverage':'Coverage')+'</strong>'+esc(coverage[x.id])+'</p><small>'+x.cue+' · '+x.frames+' frames</small>'+(isM?details('Editing note','<p>'+esc(x.detail)+'</p>'):links(x.id))+'</div>'+vid(x.id,'Blender playblast',x.id,'')+img(x.id,'First frame · '+x.id)+'</div>'})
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
 const flow=(start,end,cls='')=>'<div class="flow '+cls+'">'+pages.slice(start,end).map(([id,label],i)=>'<a class="bubble" href="#'+id+'"><span>'+(cls?String.fromCharCode(65+i):String(i+1).padStart(2,'0'))+'</span>'+label+'</a>').join('')+'<i aria-hidden="true" class="turn"></i>'+(cls?'':'<i aria-hidden="true" class="turn extra"></i><i aria-hidden="true" class="turn extra last"></i>')+'</div>'
 return '<div class="home"><h1>Prework <i>/ Before you begin</i></h1>'+flow(0,4,'pre')+'<h2>The Blender Method</h2>'+flow(4,12)+'</div>'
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
 app.innerHTML='<div class="bar">'+back+'<span class="tag">'+(idx<4?'Prework '+String.fromCharCode(65+idx):'Step '+(idx-3)+' / 8')+'</span>'+ahead+'</div><h1>'+title+'</h1><p class="intro">'+lead+'</p>'+details('Student prompt · '+label,copy(task),'prompt')+body()+'<footer>'+back+ahead+'</footer>'
 if(id==='set'||id==='actors')updateStage(0)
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
  if(!b.dataset.label)b.dataset.label=b.textContent;const pre=b.previousElementSibling
  try{await navigator.clipboard.writeText(pre.textContent);b.textContent='Copied'}catch{const r=document.createRange();r.selectNodeContents(pre);getSelection().removeAllRanges();getSelection().addRange(r);b.textContent='Text selected · press ⌘C or Ctrl+C'}
  setTimeout(()=>b.textContent=b.dataset.label,2200)
 }
 if(b.matches('.zoom')){
 document.querySelectorAll('audio,video').forEach(v=>v.pause())
 images=[...b.closest('figure').parentElement.querySelectorAll('.zoom img')].filter(x=>x.getClientRects().length);show(images.indexOf(b.querySelector('img')))
 }
 if(b.hasAttribute('data-pass'))updateStage(+b.dataset.pass)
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
