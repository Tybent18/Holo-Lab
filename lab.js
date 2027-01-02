(()=>{
const lab=$('#lab'),stage=$('#stage'),ring=$('#ring'),floor=$('#floor'),dots=$('#dots'),tabs=[...document.querySelectorAll('.modes button')],motion=$('#motion')
const names=['Robotics','Research','Software','Experience','Concepts'],models=[0,1,2,3,4],colors=['94,255,226','110,193,255','176,150,255','255,184,110','109,229,255']
const group=[
['Robotics','Hardware & control','EV3, embedded C and digital logic',0],
['Research','Simulation lab','Decisions, memory and swarms',1],
['Software','Developer tools','Debugging and media production',2],
['Experience','Field notes','Service, operations and research',3],
['Concepts','Education design','From Starlore to Rhinehart',4]]
const project=(j,model)=>[projects[j][0],projects[j][1],projects[j][2],model,projects[j][4]+' '+projects[j][5],j]
const sets=[
[project(1,0),['USB game controller','Embedded systems','I soldered and programmed a controller with buttons and directional sensor input.',2,'I adapted existing arcade code and connected the controller over USB. The original interface code is missing, so I can describe its behavior but can’t reproduce the exact sensor configuration.'],['Nexys FPGA','Digital logic','I programmed logic gates and demonstrated their outputs on a physical board.',3,'In a separate logic design lab I calculated circuit behavior and my partner rendered the wiring diagrams. My microcomputer coursework also covered digital pins, analog input and serial output.']],
[project(2,5),project(3,1),project(5,4),project(6,6)],
[project(0,2),project(4,4),project(7,4)],
[...document.querySelectorAll('#history details')].map((d,j)=>[['Aetna','Amazon SAT1','UTSA research','Engineering studies'][j],d.querySelector('small').textContent,['I helped members navigate benefits, handling over 1,000 calls in a typical month.','I used station rates and inventory mix to balance workloads across two floors.','I worked on a lab website and presented Web Print in summer 2018.','My coursework spanned mechatronics, computer engineering and robotics.'][j],j+1,d.querySelector('p').textContent]),
[['Starlore','Daycare','Exploration badges give children credit for trying something new.',1],['Evergrove Academy','Elementary','Badges track progress as students demonstrate skills at each grade level.',4],['Silverleaf Academia','Middle school','Student houses connect identity to interests like mathematics and science.',2],['Fablecroft Institute','High school','Students work to restore privileges after breaking school rules.',3],['Rhinehart University','University','Thunder Camp introduces students to mentors. Signal Path focuses on coding.',4],['Lazy Math Basic','Launch plan','Start with one subject and test whether learners come back before expanding.',6]]]
let current=-1,deck=group,pos=0,aim=0,time=0,stop=matchMedia('(prefers-reduced-motion: reduce)').matches,drag=null,swiped=false,tiles=[],w,h,W,stamp=0
const mod=(x,n)=>(x%n+n)%n,idx=()=>mod(aim,deck.length),el=(tag,parent,str)=>{let e=document.createElement(tag);if(str)e.textContent=str;parent.append(e);return e}
names.forEach((n,i)=>el('button',$('#shortcuts'),n).onclick=()=>show(i))
function show(g=-1,start=0){
 current=g;deck=g<0?group:sets[g];pos=aim=start;lab.classList.toggle('deep',g>=0);$('#up').hidden=g<0
 $('#labtitle').innerHTML=g<0?'Holo<span>Lab</span>':names[g];$('#breadcrumb').textContent=g<0?'Interactive portfolio':'HoloLab / '+names[g]
 $('#hint').textContent=g<0?'Drag to rotate · Select a hologram to explore':'Swipe or use the controls to rotate through details'
 Array.from($('#shortcuts').children).forEach((b,i)=>b.classList.toggle('active',i===g))
 ring.replaceChildren();dots.replaceChildren()
 tiles=deck.map(([name,label,text,m,more,j],i)=>{
 let b=el('button',ring);b.className='tile';let col=colors[g<0?i:mod(g+i,5)];b.style.setProperty('--rgb',col);b.style.setProperty('--glow','rgb('+col+')')
 el('small',b,label);let c
 if(demos[name]){
  const img=el('img',b)
  img.src='previews/'+demos[name][0]+'.jpg'
  img.alt='';img.draggable=false;img.className='tileDemo'
 }else{c=el('canvas',b);c.width=520;c.height=300;c.setAttribute('aria-hidden','true')}
 el('b',b,name);el('i',b,text);el('em',b,g<0?'Explore section':name==='Drone Hive'?'Explore simulation':name==='Obsidian Arcade'?'Watch arcade demo':j===1?'Watch demo':more?'View details':'Read concept')
 b.onclick=ev=>{if(swiped&&ev.detail)return;if(g<0)show(i);else if(i!==idx())go(i);else activate()}
 let d=el('button',dots);d.setAttribute('aria-label','Rotate to '+name);d.onclick=()=>go(i)
 return {b,c,m,col}
 });highlight();resize()
}
function activate(){let [n,l,s,m,p,j]=deck[idx()]
 if(current<0)return show(idx())
 if(j!=null){filter='All';render();$('.grid').children[j].click();return}
 openPanel(n,'<small>'+l+'</small><p>'+s+'</p><p>'+(p||$('#ideas details'+(idx()===5?':last-of-type':':first-of-type')+' p').textContent)+'</p>')}
function go(i){let n=deck.length;turn(mod(i-idx()+n/2,n)-n/2)}
function turn(delta){aim+=delta;highlight();if(stop)pos=aim;layout()}
function highlight(){tiles.forEach(({b},i)=>{b.classList.toggle('lit',i===idx());b.tabIndex=i===idx()?0:-1;dots.children[i].classList.toggle('active',i===idx());dots.children[i].setAttribute('aria-pressed',i===idx())});$('#announce').textContent=deck[idx()][0]}
function resize(){w=stage.clientWidth;h=stage.clientHeight;W=ring.clientWidth;floor.width=w*1.5;floor.height=h*1.5;layout();draw()}
function layout(){let n=deck.length;tiles.forEach(({b},i)=>{
 let v=mod(i-pos+n/2,n)-n/2,a=Math.abs(v),k=Math.sign(v),small=W<690
 let x=k*(small?Math.min(310,W*.71)*a:W*(.255*Math.min(1,a)+.286*Math.max(0,a-1)))
 let z=-Math.min(3,a)*(small?260:225),y=-Math.min(a,2)*h*.054
 if(n===2){x=Math.sin((i-pos)*Math.PI)*W*.28+(1-Math.cos((i-pos)*Math.PI))*W*(small?.33:.16);z=-185*(1-Math.cos((i-pos)*Math.PI));y=z*.09}
 b.style.transform='translate(-50%,-50%) translate3d('+x+'px,'+y+'px,'+z+'px) rotateY('+(-Math.sign(x)*Math.min(a,1)*32)+'deg) scale('+(1-.112*Math.min(a,2))+')'
 b.style.zIndex=String(100-Math.round(a*20));b.style.opacity=Math.max(0,(1-.22*a)*(n>2?Math.min(1,(n/2-a)*2):1))
 b.style.pointerEvents=a>2.25?'none':'auto'
})}
function model({c,m,col},phase){
const q=c.getContext('2d');q.clearRect(0,0,520,300);let angle=phase,cs=Math.cos(angle),sn=Math.sin(angle)
function point([x,y,z]){let d=x*sn+z*cs;return [260+(x*cs-z*sn)*1.18,142+(y*.91-d*.39)*1.18]}
function path(p,alpha=.85,stroke=2){q.beginPath();p.forEach((v,i)=>q[i?'lineTo':'moveTo'](...point(v)));q.strokeStyle='rgba('+col+','+alpha+')';q.lineWidth=stroke;q.stroke()}
function circle(r,y,tilt=0,x=0,z=0){path(Array.from({length:49},(_,i)=>{let a=i*Math.PI/24;return[x+r*Math.cos(a),y+r*Math.sin(a)*Math.sin(tilt),z+r*Math.sin(a)*Math.cos(tilt)]}),.8)}
function box(x,y,z,l,b,d){let f=u=>[[x-l,u,z-d],[x+l,u,z-d],[x+l,u,z+d],[x-l,u,z+d],[x-l,u,z-d]],top=f(y-b),bot=f(y+b);path(top);path(bot);for(let i=0;i<4;i++)path([top[i],bot[i]])}
if(m===0){box(0,-5,0,68,34,47);box(0,-46,0,38,7,29);for(let i of [-1,1]){for(let j of [-1,1]){for(let x of [i*66,i*84])path(Array.from({length:33},(_,k)=>[x,34+31*Math.sin(k*Math.PI/16),j*38+31*Math.cos(k*Math.PI/16)]))}circle(17,-9,Math.PI/2,i*26,49);circle(10,-9,Math.PI/2,i*26,49)}}
if(m===1||m===6){for(let j=-5;j<=5;j++)circle(Math.sqrt(73**2-(j*13)**2),j*13);for(let k=0;k<7;k++){angle=phase+k*.45;cs=Math.cos(angle);sn=Math.sin(angle);circle(73,0,Math.PI/2)}circle(106,0,.6);circle(105,0,-.72)}
if(m===2){box(0,0,0,70,14,70);box(0,-22,0,46,8,46);for(let i=-60;i<=60;i+=15)for(let j of [-1,1]){path([[i,0,j*70],[i,0,j*92],[i,9,j*92]]);path([[70*j,0,i],[92*j,0,i],[92*j,9,i]])}}
if(m===3)for(let j=-2;j<3;j++){let b=42+j*13;box(j*38,62-b,0,12,b,22)}
if(m===4)for(let j=-2;j<3;j++)box(0,j*29,0,64,2,58)
if(m===5){box(0,0,0,29,13,29);for(let x of [-65,65])for(let z of [-65,65]){path([[0,0,0],[x,0,z],[x,-14,z]],1,5);circle(37,-14,0,x,z);circle(33,-14,0,x,z)}}
q.strokeStyle='rgba('+col+',.55)';for(let r of [91,123,131]){q.beginPath();q.ellipse(260,255,r,17*r/110,0,0,7);q.stroke()}}
function draw(){
let f=floor.getContext('2d');f.setTransform(1.5,0,0,1.5,w*.75,h*1.17);f.clearRect(-w/2,-h*.8,w,h*1.1)
let R=Math.min(w*.52,760)
for(let i=0;i<17;i++){let r=R*(.26+i*.053);f.strokeStyle='rgba(64,206,255,'+([2,11,14].includes(i)?.52:.115)+')';f.setLineDash(i===14?[2,7]:[]);f.beginPath();f.ellipse(0,0,r,h*.185*r/R,0,0,7);f.stroke()}
f.setLineDash([]);for(let k=0;k<6;k++){let start=k*1.047+time*.28;f.beginPath();f.strokeStyle='#4ffce6';f.lineWidth=2;f.ellipse(0,0,R*.74,h*.137,0,start,start+.35);f.stroke();f.lineWidth=1}
tiles.forEach((o,i)=>o.c&&model(o,time+i*.65+pos*.6))}
function loop(t){if(!lab.hidden&&lab.getBoundingClientRect().bottom>0&&t-stamp>32){stamp=t;if(!drag&&Math.abs(aim-pos)>.0005){pos+=(aim-pos)*.21;layout()}if(!stop){time+=.013;draw()}}requestAnimationFrame(loop)}
stage.onpointerdown=e=>{if(e.button!==0)return;swiped=false;drag={x:e.clientX,p:pos}}
stage.onpointermove=e=>{if(!drag)return;let dx=e.clientX-drag.x;if(Math.abs(dx)>7){swiped=true;stage.setPointerCapture(e.pointerId);stage.classList.add('dragging')}if(swiped){pos=drag.p-dx/Math.min(290,w*.54);layout()}}
stage.onpointerup=stage.onpointercancel=e=>{if(!drag)return;if(swiped){let d=pos-drag.p;aim=Math.round(Math.abs(d)>.15&&Math.abs(d)<.5?drag.p+Math.sign(d):pos);highlight();if(stop)pos=aim;layout()}drag=null;stage.classList.remove('dragging');setTimeout(()=>swiped=false,80)}
stage.onpointerleave=e=>{if(drag&&!swiped)drag=null}
$('#next').onclick=()=>turn(1);$('#prev').onclick=()=>turn(-1);$('#up').onclick=()=>show(-1,current);$('#docs').onclick=()=>$('#cv').click()
motion.textContent=stop?'Resume motion':'Pause motion';motion.onclick=()=>{stop=!stop;motion.textContent=stop?'Resume motion':'Pause motion'}
document.addEventListener('keydown',e=>{if(lab.hidden||modal.open||lab.getBoundingClientRect().bottom<0)return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();turn(e.key==='ArrowRight'?1:-1);if(ring.contains(document.activeElement))tiles[idx()].b.focus({preventScroll:true})}if(e.key==='Escape'&&current>=0)show(-1,current);if(e.key==='Enter'&&e.target===stage)activate()})
tabs.forEach((b,i)=>b.addEventListener('click',()=>{lab.hidden=i!==0;$('header').hidden=!i;tabs.forEach(x=>x.setAttribute('aria-pressed',x===b));if(!i)resize()}))
tabs[1].setAttribute('aria-pressed',false)
show();window.addEventListener('resize',resize);requestAnimationFrame(loop)
})()
