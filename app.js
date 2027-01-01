const $=q=>document.querySelector(q), modal=$('dialog')
function openPanel(t,s){$('#title').textContent=t;$('#content').innerHTML=s;modal.showModal();modal.scrollTop=0}
$('#closeBtn').onclick=()=>modal.close();modal.onclose=()=>$('#content').replaceChildren()
$('#cv').onclick=()=>openPanel('Choose a résumé',Object.entries({Software:'Software development',AI_ML:'AI and machine learning',Embedded_Systems:'Embedded systems',Technical_Support:'Technical support',Remote_Customer_Service:'Remote customer service',Operations:'Operations'}).map(([k,v])=>'<a href="TyRon_Bentley_'+k+'.pdf" target="_blank" rel="noopener">'+v+' · PDF</a>').join(''))
const projects=[
['AI Debugger Pro','Software','A debugging tool I built after spending too much time chasing errors in my video editor.','24 of 24 expected classifications matched in a fixed benchmark.','I separated diagnosis from permission to edit. A proposed change needs user approval, then the program runs again to check the result.','The tool supports Python, C, C++ and Java. The benchmark recorded a median latency of 283 ms. Two of the 16 failure cases lacked supporting error output. A classification match alone doesn’t prove the repair worked.'],
['Rush Hour','Robotics','Kevin Yang and I built a LEGO Mindstorms cart to respond to obstacles in its path.','EV3 motors, ultrasonic sensing and MATLAB control logic.','We assembled the robot, adapted a starter script and experimented with detection distance and motor turns. The 2016 classroom clip shows the robot responding to a moving board.','Our project covered port assignments, communication between the computer and the EV3 brick, and translating LEGO functions into MATLAB. The footage illustrates behavior without measuring detection accuracy.'],
['Drone Hive','Research','Could a relay network help drones explore unstable excavation sites? I tested what happens when a link fails.','24 simulated drones, three infrastructure strategies and five seeds.','I modeled exploration in two dimensions. I tracked coverage, endurance and connectivity and tested what happened when the first relay failed.','A later diagnostic run produced 210 metric rows across seven scenarios, ten seeds and three observation phases. These are simulation checks. Field performance remains untested.'],
['Adaptive Memory','Research','Can forgetting help a model learn something new? I compared three strategies using handwritten digits.','Five random seeds tested persistent memory, passive decay and reinforced retention.','I wanted to know whether losing old information would help a model adjust to a new task. In this test, passive decay reduced accuracy.','Reinforced retention performed similarly to the persistent baseline. Neither decay approach improved retention of the first task in this experiment.'],
['AI Media Studio','Software','A personal video production tool for previewing themes, adjusting audio and exporting short explainers.','From a production workflow to a short tax explainer.','I wanted to coordinate several production tasks without rebuilding the same video layout every time. I added preview and theme controls so I could make decisions before export.','The archived work includes a live render demo and a short tax explainer. Feature-length production remains a long-term goal.'],
['Human–AI Codecision','Research','When should a person intervene in an automated decision? I tested policies under changing conditions.','3,600 synthetic decisions with a shift in the final quarter.','I modeled what happens when the reliability of an automated partner changes during a task.','Each policy ran for 180 trials per seed across five seeds. All decisions were simulated. The results cannot establish how real people would respond.'],['Decentralized Swarm','Research','How do incentives and communication limits shape group behavior?','First-stage checks cover reward accounting, rule-based baselines and reproducibility.','My undergraduate nanotechnology research inspired me to ask how small agents coordinate when each one has limited information.','I checked how the simulation records rewards and compared rule-based strategies. These tests establish a baseline for future learning experiments. The animated sculpture on this page is artwork, separate from the experiment.']]
let eng=false,filter='All'
const colors=['#68ffe0','','#8fbaff','#d4adff','#ffb178','#89f6d4','#66f2d2']
function art(i){
if(i===1)return '<img class=thumb src="cart.jpg" alt="EV3 robot approaching an obstacle">'
let a=colors[i],s=''
for(let j=0;j<25;j++){
let d='';for(let x=-10;x<=410;x+=3){let y=100+Math.sin(x*.019+j*.11+i)*Math.sin(x*.011+i)*76+(j-12)*4;d+= (d?'L':'M')+x+','+y.toFixed(1)}
s+='<path d="'+d+'" fill="none" stroke="'+a+'" opacity="'+(.25+j*.025)+'"/>'}
if(i===0)s=Array.from({length:13},(_,k)=>'<path d="M0 '+(5+k*16)+' H'+(100+k*6)+' l42 '+(6-k)*6+' h250" fill="none" stroke="'+a+'" opacity=".55"/>').join('')+'<rect x="156" y="56" width="88" height="88" rx="14" fill="#0c2731" stroke="'+a+'"/><text x="200" y="111" text-anchor="middle" fill="'+a+'" font-size="32" font-family="monospace">&lt;/&gt;</text>'
if(i===2){s='';for(let j=0;j<42;j++){let x=j*167%390,y=j*j*13%185;s+='<path stroke="'+a+'" opacity=".23" d="M'+x+' '+y+'L200 105"/><circle fill="'+a+'" cx="'+x+'" cy="'+y+'" r="2.8"/>'}for(let r of [7,20,42,76,113])s+='<circle cx="200" cy="105" r="'+r+'" fill="none" stroke="'+a+'" opacity=".7"/>'}
return '<svg class="thumb" aria-hidden="true" viewBox="0 0 400 200" style="background:radial-gradient(ellipse,'+a+'2b,#081322)">'+s+'</svg>'}
function render(){
$('#filters').replaceChildren();$('.grid').replaceChildren()
for(let t of ['All','Software','Robotics','Research']){let b=document.createElement('button');b.textContent=t;b.style.padding='7px 11px';b.setAttribute('aria-pressed',t===filter);if(t===filter)b.className='primary';b.onclick=()=>{filter=t;render();$('#filters .primary').focus()};$('#filters').append(b)}
projects.forEach(([name,cat,q,e,p,r],i)=>{if(filter!='All'&&filter!=cat)return;let b=document.createElement('button');b.className='card';b.innerHTML=art(i)+'<span class=body><small>'+cat+'</small><b>'+name+'</b><em>'+(eng?e:q)+'</em><strong>'+(i===1?'Watch robot demo':'View project')+'</strong></span>';b.onclick=()=>openPanel(name,(i===1?'<video playsinline muted controls poster="cart.jpg" src="cart.mp4" aria-label="A small classroom robot turns near a moving obstacle"></video>':'')+'<p>'+p+'</p><small>Technical notes</small><p>'+r+'</p>'+(i===0?'<a href="https://github.com/Tybent18/ai-debugger-pro">GitHub repository</a>':''));$('.grid').append(b)})
}
document.querySelectorAll('.modes button:not(#enter)').forEach((b,i,list)=>b.onclick=()=>{eng=!!i;document.body.classList.toggle('engineering',eng);list.forEach(a=>a.setAttribute('aria-pressed',a===b));render()});render()
const c=$('header canvas'),ctx=c.getContext('2d'),button=$('#pause');c.width=1040;c.height=850
let paused=matchMedia('(prefers-reduced-motion:reduce)').matches,t=0,tilt=0,last=0
function paint(){
ctx.clearRect(0,0,1040,850)
for(let k=0;k<65;k++){let v=k*.09666,co=Math.cos(v),si=Math.sin(v)
ctx.fillStyle='hsl('+(172+41*(si+1)/2)+' 98% '+(65+15*co)+'%)';ctx.beginPath()
for(let j=0;j<165;j++){
let u=j*.03808+t,ang=v+2*u+t,R=292+90*Math.cos(ang)+45*Math.sin(3*u+t),x=R*Math.cos(u),y=R*Math.sin(u),z=105*Math.sin(ang)+65*Math.sin(2*u),h=.60+tilt+.12*Math.cos(t),b=y*Math.sin(h)+z*Math.cos(h),depth=y*Math.cos(h)-z*Math.sin(h),s=1+depth/1800,px=515+(x*.87+b*.49)*s,py=400+(b*.87-x*.49)*s,r=1.65+depth*.0027
ctx.moveTo(px+r,py);ctx.arc(px,py,r,0,6.284)}
ctx.fill()}}
function loop(now){if(!paused&&now-last>42){last=now;if(!$('header').hidden&&c.getBoundingClientRect().bottom>0){t+=.004;paint()}}requestAnimationFrame(loop)}
c.onpointermove=e=>{tilt=(e.offsetX/c.clientWidth-.5)*1.1;paint()}
function label(){button.textContent=paused?'Play':'Pause'}button.onclick=()=>{paused=!paused;label()};label();paint();requestAnimationFrame(loop)
