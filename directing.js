// Current classroom renders, paired for screen sharing.
const classroomShots=[
 ['The classroom','WIDE · locked symmetry','“Who let the charity case in?” Two desks. Two empty seats.','wide'],
 ['Cassius enters','WIDE · hold the doorway','He enters; attention shifts.','entry'],
 ['Meet the power lead','CLOSE-UP · hold','Let his stillness register.','cassius'],
 ['Everyone notices','MEDIUM · reaction cut','Whispers and glances establish his pull.','students'],
 ['The invitation','MEDIUM · deep staging','He strides in. She pats the chair; he looks at her, then his eyes go to Linney.','turn'],
 ['She turns back','MEDIUM · deep staging','Her look connects to Cassius at the door.','turn'],
 ['Linney looks up','CLOSE-UP · reaction cut','A glance, then back to her book.','linney'],
 ['The put-down','MEDIUM · hold, then whip pan right','“Don’t look so hopeful. He’s not sitting with you.”','offer'],
 ['He hears it','CLOSE-UP · hold','His expression changes.','cassius'],
 ['The choice','WIDE · actor moves, camera holds','He pauses, then chooses Linney.','choice'],
 ['He sits beside her','WIDE · hold','Chair scrape. Vivienne’s seat stays empty.','seated'],
 ['Her page stops','INSERT · exact overhead','Her thumb stops mid-turn as he sits. Hold the tiny pause.','pen','11A'],
 ['He smiles, she looks down','MEDIUM CLOSE-UP · two-shot','He smiles at her; she drops her eyes, almost smiling.','linney','11B'],
 ['The flip lands','WIDE · hold the consequence','Power Lead Chooses YOU.','seated','12']
].map((shot,i)=>{shot[4] ||= String(i+1).padStart(2,'0');return shot}).filter(shot=>shot[4]!=='06');
const shotImage=n=>`assets/classroom-build/S${Number(n)===5?'06':String(n).padStart(2,'0')}.png`;
function classroomSketch(kind){
 const person=(x,y,c,label)=>`<circle cx="${x}" cy="${y}" r="9" fill="#e5c8b5"/><rect x="${x-10}" y="${y+10}" width="20" height="23" rx="4" fill="${c}"/><text x="${x}" y="${y+48}" text-anchor="middle">${label}</text>`;
 const chair=x=>`<rect x="${x-12}" y="79" width="24" height="28" rx="6" fill="none" stroke="#e4a18c" stroke-width="3"/>`;
 let content='';
 if(kind==='pen')return art('pen');
 if(['cassius','linney'].includes(kind))content=person(200,48,kind==='cassius'?'#46454c':'#a9aaae',kind==='cassius'?'Cassius':'Linney');
 else if(kind==='students')content=[100,160,220,280].map((x,i)=>person(x,44,['#bfd6e5','#c8b9db','#c5ddd3','#eee3cc'][i],i<2?'whisper':'look')).join('');
 else if(['offer','turn'].includes(kind))content='<rect x="92" y="112" width="200" height="10" fill="#ccb076"/>'+person(135,55,'#44434a','Vivienne')+chair(240)+(kind==='turn'?'<rect x="320" y="10" width="45" height="70" fill="#677e70"/>'+person(342,24,'#44434a','Cassius'):'')+'<path d="M145 78L228 82" stroke="#e5c8b5" stroke-width="5"/>';
 else content='<rect x="181" y="8" width="38" height="54" fill="#718a79"/><rect x="35" y="112" width="135" height="10" fill="#ccb076"/><rect x="230" y="112" width="135" height="10" fill="#ccb076"/>'+person(65,62,'#44434a','Vivienne')+person(335,62,'#a9aaae','Linney')+chair(140)+(kind==='seated'?person(260,62,'#44434a','Cassius'):chair(260))+(kind==='entry'?person(200,18,'#44434a','Cassius'):kind==='choice'?person(200,62,'#44434a','Cassius'):'');
 return `<svg viewBox="0 0 400 140" role="img" aria-label="${kind} simplified staging"><rect width="400" height="140" fill="#303d38"/><g fill="#eee" font-family="system-ui" font-size="10">${content}</g></svg>`;
}
// Proposed camera and performance directions, indexed by stable production shot ID.
const shotDirections={
 '01':['▣ HOLD','Locked, frontal wide. Keep the aisle centered.','Vivienne sneers across the aisle: “Who let the charity case in?” Linney keeps reading. Both spare chairs stay empty.'],
 '02':['▣ HOLD','Hold the doorway in the centered wide.','Cassius steps through, pauses, then starts down the aisle.'],
 '03':['▣ HOLD','Locked close-up at eye level.','Cassius pauses and surveys the room with a small eye movement.'],
 '04':['▣ HOLD','Locked medium on the students.','Heads turn toward Cassius; two girls lean together, whisper and giggle.'],
 '05':['▣ HOLD','Hold Vivienne and the empty chair foreground, the doorway deep behind her.','Cassius strides in. Vivienne pats the empty chair; he looks at her for a beat, then his eyes slide across to Linney. Classmates follow his eyes.'],
 '07':['▣ HOLD','Locked close-up on Linney.','She glances toward Cassius, then lowers her eyes to the page. Behind her, students keep reading, writing and whispering.'],
 '08':['→ WHIP','Hold on Vivienne for the line, then whip pan right; the blur hides the middle and the camera snaps onto Linney. (Seedance 2.5.)','Vivienne gives Linney a dismissive smile; Linney keeps her eyes down. Students behind them whisper and trade glances; two stifle laughs.'],
 '09':['▣ HOLD','Locked close-up. Let his reaction play.','Cassius, stopped mid-aisle, hears the insult; his eyes shift toward Vivienne and his jaw settles.'],
 '10':['▣ HOLD','Locked symmetrical wide; show both empty chairs.','Cassius stops, looks at Vivienne, then turns toward Linney’s chair. Students lean forward, nudge each other and whisper.'],
 '11':['▣ HOLD','Hold the wide through the sit.','Cassius pulls out Linney’s adjacent chair and sits behind the desk. Students turn to each other; one covers a gasp.'],
 '11A':['↓ OVERHEAD','Locked straight down on her open book.','Her thumb starts to turn the page, stops mid-turn and presses it flat.'],
 '11B':['▣ HOLD','Locked medium close-up two-shot, shallow focus; Cassius frame left, Linney frame right.','He turns to her with a small warm smile; she glances up, then drops her eyes to her book, almost smiling.'],
 '12':['▣ HOLD','Locked wide; keep the rejected chair visible.','Vivienne glares at them. Linney looks up and smiles at Cassius; he smiles back. Vivienne’s hand leaves the chair and she looks away.']
};
// Audience response: one feeling and the visible choice that earns it.
const shotFeelings={
 '01':['Isolation + discomfort','The wide holds Linney apart while everyone can hear the insult.'],
 '02':['Curiosity','The centered doorway makes us watch his arrival.'],
 '03':['Curiosity','The close-up lets us search his unreadable face.'],
 '04':['Anticipation','Their whispers show us why his attention matters.'],
 '05':['Anticipation','Her hand on the empty chair makes her expectation visible.'],
 '07':['Vulnerability','The close-up catches the glance she tries to hide.'],
 '08':['Discomfort','Holding on her smile makes the cruelty deliberate.'],
 '08-END':['Isolation','The whip lands on Linney, then holds us with her hurt.'],
 '09':['Hope','His small change of expression tells us he noticed.'],
 '10':['Anticipation','Both empty chairs stay visible while he chooses.'],
 '11':['Relief','The held wide lets us see him take Linney’s side.'],
 '11A':['Anticipation','The tiny stopped movement makes her nerves visible.'],
 '11B':['Tenderness','The shared close frame lets us feel their connection.'],
 '12':['Relief + satisfaction','The empty chair makes Vivienne’s rejection visible.']
};
function audienceFeeling(id){const [emotion,reason]=shotFeelings[id];return `<div class="blocking-row audience-row"><b>AUDIENCE<br>FEELS</b><span><strong>${esc(emotion)}</strong> · ${esc(reason)}</span></div>`}
function classroomCard(s,i,direct=false){
 const number=s[4]||String(i+1).padStart(2,'0');const direction=shotDirections[number];
 const caption=direct?`${audienceFeeling(number)}<div class="blocking-row"><b>CAMERA</b><span>${esc(direction[1])}</span></div><div class="blocking-row"><b>ACTORS</b><span>${esc(direction[2])}</span></div>`:`<div class="storyboard-emotion"><span>AUDIENCE FEELS</span> ${esc(shotFeelings[number][0])}</div><b>${esc(s[1])}</b><p>${esc(s[2])}</p>`;
 return `<article class="classroom-card"><h3>${number} · ${esc(s[0])}${direct?`<span class="move-badge">${esc(direction[0])}</span>`:''}</h3><img src="${shotImage(number)}" alt="${esc(s[0])}"/><div class="classroom-geometry">${classroomSketch(s[3])}<small>Simplified staging</small></div><div class="classroom-caption">${caption}<a href="classroom-shot-${number}.html">References & full prompt ↗</a></div></article>`
}
let classroomPair=0;
function renderClassroomPair(n){
 classroomPair=Math.max(0,Math.min(Math.ceil(classroomShots.length/2)-1,n));
 for(const id of ['storyboard','direct']){
 const root=$('#'+id);root.classList.add('classroom-slide');
 root.innerHTML=`<div class="classroom-toolbar"><h1>${id==='direct'?'Camera &amp; blocking':'The Empty Chair'} <small>· Wes-inspired test</small></h1><div class="classroom-pairs" aria-label="Shot pairs">${Array.from({length:Math.ceil(classroomShots.length/2)},(_,j)=>`<button data-classroom-pair="${j}" class="${j===classroomPair?'active':''}" aria-pressed="${j===classroomPair}">${classroomShots.slice(j*2,j*2+2).map(shot=>shot[4]).join('–')}</button>`).join('')}${id==='direct'?'<button data-pan-08>08 · START → END</button>':''}</div></div><div class="classroom-grid">${classroomShots.map((s,i)=>`<div ${Math.floor(i/2)!==classroomPair?'hidden':''}>${classroomCard(s,i,id==='direct')}</div>`).join('')}</div><div class="classroom-controls"><button data-classroom-prev ${classroomPair===0?'disabled':''}>← Previous shots</button><span>${classroomPair+1} / ${Math.ceil(classroomShots.length/2)} · Stills above, staging below · camera moves are proposals</span><button data-classroom-next ${classroomPair===Math.ceil(classroomShots.length/2)-1?'disabled':''}>Next shots →</button></div>`;
 root.querySelector('[data-pan-08]')?.addEventListener('click',renderPan08);
 root.querySelectorAll('[data-classroom-pair]').forEach(b=>b.onclick=()=>renderClassroomPair(+b.dataset.classroomPair));
 root.querySelector('[data-classroom-prev]').onclick=()=>renderClassroomPair(classroomPair-1);
 root.querySelector('[data-classroom-next]').onclick=()=>renderClassroomPair(classroomPair+1);
 }
}
function renderPan08(){
 const root=$('#direct');
 root.querySelectorAll('[data-classroom-pair]').forEach(b=>{b.classList.remove('active');b.setAttribute('aria-pressed','false')});
 root.querySelector('[data-pan-08]').classList.add('active');root.querySelector('[data-pan-08]').setAttribute('aria-pressed','true');
 root.querySelector('.classroom-grid').innerHTML=[['START · Vivienne','S08.png','offer','Hold while Vivienne delivers the put-down.','Vivienne looks across at Linney; her hand stays on the chair.','08'],['END · Linney','S08-whip-END.png','linney','Whip pan right and snap onto Linney; hold.','Linney keeps her eyes down; her thumb presses the page flat.','08-END']].map(([title,image,diagram,camera,actors,id])=>`<div><article class="classroom-card"><h3>${title}<span class="move-badge">→ WHIP PAN</span></h3><img src="assets/classroom-build/${image}" alt="${title} pan reference"><div class="classroom-geometry">${classroomSketch(diagram)}<small>Simplified staging</small></div><div class="classroom-caption">${audienceFeeling(id)}<div class="blocking-row"><b>CAMERA</b><span>${camera}</span></div><div class="blocking-row"><b>ACTORS</b><span>${actors}</span></div><a href="classroom-shot-${id}.html">References & full prompt ↗</a></div></article></div>`).join('');
 root.querySelector('.classroom-controls').innerHTML='<button data-pan-back>← Shot list</button><span>ONE SHOT · START → WHIP PAN → END · Seedance 2.5 · the blur hides the middle</span><button data-pan-forward>Next: he hears →</button>';
 root.querySelector('[data-pan-back]').onclick=()=>renderClassroomPair(3);
 root.querySelector('[data-pan-forward]').onclick=()=>renderClassroomPair(3);
}
renderClassroomPair(0);
[['#scene-art',1],['#still-art',5],['#motion-art',5]].forEach(([selector,n])=>{const target=$(selector);target.classList.add('render-stack');target.insertAdjacentHTML('afterbegin',`<img src="${shotImage(n)}" alt="Current Empty Chair rendered reference">`)});

// Reference inputs belong in the lesson itself, above the small teaching sketches.
const referenceSlides=[
 ['Cassius · character sheet','cassius.png','Face · hair · costume',classroomSketch('cassius')],
 ['The empty classroom','room.png','Door · separate desks · light',scene()],
 ['Vivienne · character sheet','vivienne.png','Same house crest as Cassius',classroomSketch('offer')],
 ['Linney · character sheet','linney.png','Linney alone wears plain grey',classroomSketch('linney')],
 ['Background house uniforms','house-uniforms.png','Pastel blue · cream · lilac · teal',classroomSketch('students')],
 ['The composed first frame','S01.png','One empty chair beside each woman',classroomSketch('wide')]
];
function renderReferencePair(pair=0){
 const root=$('#references');root.classList.add('classroom-slide');
 root.innerHTML=`<div class="classroom-toolbar"><h1>Make references <small>· Lock the people and the place</small></h1><div class="classroom-pairs" aria-label="Reference pairs">${['Person + room','Vivienne + Linney','Uniforms + frame'].map((name,i)=>`<button data-reference-pair="${i}" class="${i===pair?'active':''}" aria-pressed="${i===pair}">${name}</button>`).join('')}</div></div><div class="classroom-grid">${referenceSlides.map(([title,file,note,diagram],i)=>`<div ${Math.floor(i/2)!==pair?'hidden':''}><article class="classroom-card"><h3>${esc(title)}</h3><img src="assets/classroom-build/${file}" alt="${esc(title)}"><div class="classroom-geometry">${diagram}<small>Simplified teaching sketch</small></div><div class="classroom-caption"><b>${esc(note)}</b><p>${i===5?'Combine the references to build the shot.':'Reuse this reference when making each shot.'}</p><a href="assets/classroom-build/${file}" target="_blank" rel="noopener">Open full-size reference ↗</a></div></article></div>`).join('')}</div><div class="classroom-controls"><button data-reference-prev ${pair===0?'disabled':''}>← Previous references</button><span>${pair+1} / 3 · <a href="classroom-shot-01.html">First shot: inputs & full prompt ↗</a></span><button data-reference-next ${pair===2?'disabled':''}>Next references →</button></div>`;
 root.querySelectorAll('[data-reference-pair]').forEach(b=>b.onclick=()=>renderReferencePair(+b.dataset.referencePair));
 root.querySelector('[data-reference-prev]').onclick=()=>renderReferencePair(pair-1);
 root.querySelector('[data-reference-next]').onclick=()=>renderReferencePair(pair+1);
}
renderReferencePair();

const sceneIdeas=[
 ['wes','Wes Anderson','Pastel pink, sage and yellow · frontal symmetry · a precise social snub.'],
 ['tarantino','Quentin Tarantino','Bold contrast · confrontational framing · hold for the reaction.'],
 ['villeneuve','Denis Villeneuve','Muted color · imposing space · tension through distance and stillness.'],
 ['kubrick','Stanley Kubrick','Controlled geometry · central perspective · an unsettling sense of order.'],
 ['indie','Indie drama','Natural light · intimate faces · small reactions carry the choice.']
];
function renderIdea(i){const [id,name,note]=sceneIdeas[i];$('#ideas-tabs').innerHTML=sceneIdeas.map((s,n)=>`<button data-idea="${n}" class="${n===i?'active':''}" aria-pressed="${n===i}">${esc(s[1])}</button>`).join('');$('#idea-sheet').innerHTML=`<img src="assets/ideas/${id}.png" alt="The Empty Chair: ${esc(name)} concept storyboard sheet"><figcaption><b>Our scene · ${esc(name)}</b><span>${esc(note)}</span></figcaption>`;$('#idea-note').innerHTML=`<span>Early look tests · before our character references were locked.</span><a href="assets/ideas/${id}.png" target="_blank" rel="noopener">Open full-size sheet ↗</a>`;$('#ideas-tabs').querySelectorAll('button').forEach(b=>b.onclick=()=>renderIdea(+b.dataset.idea))}
renderIdea(0);
