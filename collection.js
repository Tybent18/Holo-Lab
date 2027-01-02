// Shared by the holographic carousel and the flat project archive.
const records={
 'rush-hour':['Rush Hour','UIW • Robotics','One classroom demo, four linked videos and the 14-slide presentation.','cart.jpg'],
 robots:['LEGO builds & circuits','UIW • Hardware','Super Castor Bot, design references and a circuit board from the lab.','archive/castor.jpg'],
 nexys:['Nexys FPGA','UTSA • Digital systems','Two board demos and signal diagrams from my Verilog labs.','archive/nexys-8.jpg'],
 logic:['Logic Design','UTSA • Circuits','Nine wiring diagrams for adders, gates and memory circuits.','archive/logic-1-1.jpg'],
 cad:['AutoCAD projects','UIW • Graphics','Anglerfish lamp study, four drawings and two original templates.','archive/angler-alt.jpg'],
 nanotech:['Nanotechnology','UTSA • Research','Ink Lab assistants, Web Print, 13 reading topics and lab safety.','archive/safety-1.jpg'],
 'school-code':['School code','GitHub • Programming','Five code collections and a board constraints file from class.'],
 certificates:['SoloLearn','Course certificates','23 certificates across programming, web development, data and AI.'],
 coursework:['Completed classes','UIW & UTSA','Engineering, computing, dual credit and general education.'],
 invaders:['Alien Invaders','Embedded systems','USB controller, game footage and Verilog from my FPGA coursework.'],
 amazon:['Amazon SAT1','Operations • 2020–2023','I coached stowers and balanced the supply of small and large items across two floors.','archive/stow.jpg']
}
const covers=Object.fromEntries(Object.values(records).map(([n,,,src])=>[n,src]))
function recordTile(id){const [name,tag,body]=records[id];return [name,tag,body,2,body,id]}
const courses=["C#", "C++", "CSS", "C", "Data Analytics with AI", "Data Science", "Ethical AI Foundations", "HTML", "JavaScript", "Java", "Machine Learning for Beginners", "PHP", "Python Core", "Python Data Structures", "Python Developer", "Python Intermediate", "Python for Beginners", "Research with AI", "Ruby", "SQL", "Swift 4", "jQuery", "Python 3 Tutorial"]
function openEvidence(id){
 const [name,tag]=records[id]
 const link=(url,title)=>'<a target="_blank" rel="noopener noreferrer" href="'+url+'">'+title+' ↗</a>'
 const file=(f,t)=>link('archive/'+f,t)
 const photo=(f,t,url='archive/'+f)=>link(url,'<img loading="lazy" src="archive/'+f+'" alt="'+t+'">'+t)
 const grid=items=>'<div class="gallery">'+items.join('')+'</div>'
 const heading=t=>'<h3>'+t+'</h3>'
 const clip=(f,t)=>'<figure><video playsinline preload="none" controls poster="'+f+'.jpg" src="'+f+'.mp4" aria-label="'+t+'"></video><figcaption>'+t+'</figcaption></figure>'
 const group=(title,items)=>heading(title)+'<ul>'+items.map(t=>'<li>'+t+'</li>').join('')+'</ul>'
 const flow=(title,...steps)=>'<figure class="flow"><figcaption>'+title+'</figcaption>'+steps.map(t=>'<span>'+t+'</span>').join('<b aria-hidden="true">↓</b>')+'</figure>'
 let body=''
 switch(id){
 case 'rush-hour':
  body=clip('cart','Classroom test • obstacle response')+'<p>'+projects[1][2]+' '+projects[1][4]+'</p>'+heading('Rush Hour presentation')+
  file('rush-hour.pdf','View all 14 slides · PDF')+file('rush-hour.pptx','PowerPoint copy · linked slide images')+
  heading('Videos linked in the slides')+'<p>These open on YouTube. Availability depends on the original uploads.</p>'+
  grid([[8,'Test and evaluate','e85DAF7Sfgk'],[11,'Storyboard','SL6xwk6Rqw8'],[13,'Reflection I','7DPOkU5URIE'],[14,'Reflection II','hGgYVoKNPGI']].map(([n,t,v])=>n>11?link('https://www.youtube.com/watch?v='+v,n+' · '+t):photo('slide-'+n+'.jpg',n+' · '+t,'https://www.youtube.com/watch?v='+v)))+heading('Technical notes')+'<p>'+projects[1][5]+'</p>'
  break
 case 'robots':
  body=heading('Super Castor Bot')+'<p>My team explored how to move a load with a LEGO robot. We changed the build and tested how it handled the extra weight.</p>'+
  grid([photo('castor.jpg','Chassis and caster'),photo('build.jpg','Classroom build')])+heading('Design references')+
  '<p>These examples from the project decks and standalone files show configurations we studied, including a gripper and several drive layouts.</p>'+
  grid(['model','model2','grip','design','guide'].map((f,i)=>photo(f+'.jpg',['Caster assembly','Ball gripper','Upright build','Low chassis','Front assembly'][i])))+
  link('https://www.nxtprograms.com/projects2.html','NXT Programs · project reference')+heading('UIW electronics lab')+photo('circuit.jpg','Circuit board on the lab bench · February 2017')
  break
 case 'nexys':
  body=grid([clip('archive/nexys-7','Board test I · LED outputs'),clip('archive/nexys-8','Board test II · switch input')])+
  heading('Inside the FPGA')+'<p>I programmed logic on a Nexys board. These diagrams trace two surviving Verilog exercises. The clips document the hardware separately.</p>'+
  grid([flow('Practicum · direct output','Eight switches','LED = SW','Eight LEDs'),flow('Practicum · display','Two 4-bit groups','Digit decoder','Multiplexed display')])+
  flow('Lab 7 · state machine','Current state q1, q0 + inputs X3, X2, X1','5-bit address → 32 × 5 ROM','Bits 4–2 → Z3, Z2, Z1<br>Bits 1–0 → next state q1, q0 ↺')+
  '<p>In a separate VGA exercise I assigned the clock to Y9 and horizontal and vertical sync to AA19 and Y19.</p>'+file('space.xdc','View VGA pin assignments · XDC')
  break
 case 'logic':
  body='<p>I calculated the circuit behavior. My lab partner Joshua Ramirez rendered the wiring diagrams. Select any drawing to open the corresponding lab PDF.</p>'+
  [['Full adder','Half adder'],['Inverter','Three-input NAND / AND','Two-input NOR / OR'],['SR latch','T flip-flop','D flip-flop','Gated D latch']].map((list,i)=>heading('Lab '+(i+1))+grid(list.map((t,j)=>photo('logic-'+(i+1)+'-'+(j+1)+'.jpg',t,'archive/wiring-'+(i+1)+'.pdf#page='+(j+1))))).join('')
  break
 case 'cad':
  body=heading('Anglerfish lamp')+photo('angler-alt.jpg','Anglerfish lamp · UIW project image')+
  '<p>My lamp project used the anglerfish’s lure as the light source. The curved support puts the bulb out in front of the jaws, while the open ribs let light through the body.</p>'+
  heading('AutoCAD drawings and templates')+'<p>These are the previews saved inside my AutoCAD files. Open the original DWGs in a CAD viewer to inspect the full geometry.</p>'+grid(['Archetype Blueprint 3','Blueprint 2','Electric Blueprint','Project 3','Fall 2016 template','Spring 2017 template'].map((t,i)=>'<div>'+photo('cad-'+i+'.png',t)+'<div class="sub">Saved '+['21 Mar 2017','1 Nov 2016','10 May 2026','8 May 2017','13 Sep 2016','20 Feb 2017'][i]+'</div><a download href="archive/drawing-'+i+'.dwg">Download DWG ↓</a></div>'))+'<p>All six files list September 13, 2016 as their creation date. That shared date may come from the template. The dates above are the last saves recorded in each file.</p>'
  break
 case 'nanotech':
  const ink=(path,title)=>link('https://github.com/Tybent18/intelligent-dev-assistant/blob/main/'+path,title)

  body=heading('Undergraduate research at UTSA')+'<p>I helped synthesize nanoparticles and maintained a microfabrication lab website. When the site kept losing edits, I built a second site so I could demonstrate the problem to my professor.</p>'+
  heading('Web Print · summer 2018')+'<p>My presentation followed a web request from the form a researcher fills out to the PHP and SQL behind it. I also explored how a voice assistant could help labs track nano-ink orders.</p>'+
  heading('Ink Lab assistants · Python')+
  '<p>Which labs need ink, and how much should we send? I explored that question in a series of prototypes using simulated inventory.</p>'+
  '<p>In the chatbot example, Lab A starts with 20 units and uses 12. That leaves 8, below the 10-unit threshold. The assistant recommends 7 more to restore the stock to 15, including a 5-unit buffer.</p>'+
  grid([ink('proto_nano_assistant/proto_nano_inv.py','Inventory and reorder rules'),ink('intermediate_nano_assistant/data_recom.py','Usage history and chatbot'),ink('nano_swarm_assistant/lab_sim.py','Multi-lab stock simulation'),ink('full_assist_RL_agent/historical_environment.py','Distribution model with history')])+
  heading('Nanotechnology reading notes · 2018')+
  '<p>Read the full text of my 13 topic files, including the original tables and bibliography. The notes include excerpts from UnderstandingNano.com and cover research by other teams.</p>'+
  file('nanotechnology.html','Browse all 13 topics and the bibliography')+
  grid([file('nanotechnology.html#electronics','Electronics'),file('nanotechnology.html#sensors','Sensors'),file('nanotechnology.html#batteries','Batteries'),file('nanotechnology.html#water-quality','Water quality')])+
  heading('Lab participation')+'<p>Dr. Ruyan Guo confirmed my time in her lab in 2018. UTSA’s Engineering Student Success Center also asked me to sign off on my undergraduate research stipends.</p>'+
  heading('Research group milestone')+'<p>UTSA reported a Guinness World Record for the smallest medical robot, developed by Soutik Betal under Dr. Ruyan Guo and Dr. Amar S. Bhalla. My role was undergraduate lab support. I did not work directly with Betal.</p>'+
  link('https://news.utsa.edu/2018/08/utsa-enters-guinness-world-records-with-smallest-medical-robot/','Read UTSA’s announcement')+
  heading('Research reports')+
  '<p>I collected my reading and seminar notes into two reports. They cover my studies and project planning, including research by other teams.</p>'+
  file('nano-applications.pdf','Nanotechnology applications · 14 source documents · PDF')+
  file('lab-methods.pdf','Research seminars and laboratory methods · PDF')+

  heading('From my notebooks')+'<p>These plain-text transcripts preserve the shorthand in my files. The laser notes are historical coursework. Contact details have been removed.</p>'+
  grid([['mapping','Bionanoparticles and 2D mapping'],['materials','Ned Thomas seminar · materials under extreme conditions'],['colloid','Triphasic colloids and light scattering'],['laser','Laser safety training notes'],['microfabrication','Web Print design outline'],['bibliography','Reading list · February 2018']].map(([n,t])=>file(n+'.txt',t)))+
  heading('Lab safety training · June 6, 2018')+grid(['SA 401 · Hazardous Waste Generator Training','SA 443.01 · Hazard Communications & Laboratory Safety','SA 465 · Laser Safety'].map((t,i)=>photo('safety-'+i+'.jpg',t)))
  break
 case 'school-code':
  body='<p>I started using GitHub in 2026. These collections organize programming practice by topic, including material from my studies.</p>'+['foundations-algorithms','oop-concepts','data-structures-practice','math-for-computing','practical-utilities'].map((r,i)=>link('https://github.com/Tybent18/'+r,['Foundations and algorithms','Object-oriented programming','Data structures','Math for computing','Practical utilities'][i])).join('')+heading('Microcomputer systems · Lab 8')+'<p>In this C lab, a blinking LED helped me check that the sensor program was still running. This excerpt from my coursework toggles the output each time the function runs.</p><pre><code>void RA5Blink(void) {\n    RA5 ^= 0x01;\n    __delay_ms(200);\n}</code></pre>'+heading('Digital systems coursework')+file('space.xdc','FPGA clock, reset and video pin constraints · XDC')
  break
 case 'certificates':
  body=file('sololearn.pdf','Open all 23 course certificates · PDF')+'<p>Select a course to open its page in the collection.</p>'+[['Python',16,22,12,15,13,14],['Data and AI',4,5,10,6,17,19],['Web development',7,2,8,21,11],['Other languages',3,1,0,9,18,20]].map(([t,...ids])=>heading(t)+grid(ids.map(i=>file('sololearn.pdf#page='+(i+1),courses[i])))).join('')
  break
 case 'invaders':
  body='<figure><video controls playsinline preload="metadata" src="archive/invaders.mp4" aria-label="Alien Invaders game on a classroom monitor"></video><figcaption>Classroom game demonstration · 13 seconds</figcaption></figure>'+
  heading('USB controller')+'<p>I soldered and programmed a microcontroller board to move a shooter with buttons or directional hand movements. It connected to the computer over USB. I adapted an existing game for the project.</p>'+
  flow('How I controlled the game','Buttons or directional sensor input','Hand-soldered microcontroller board','USB → game movement')+heading('FPGA game files · December 2018')+
  '<p>In my Digital Systems Design archive, Space.v checks the left and right buttons and keeps the ship inside the screen. The USB interface code is missing, so these files document the FPGA work separately.</p>'+
  '<pre><code>if(btnL) begin\n  spaceshipX &lt;= (spaceshipX &gt; 11)?\n    (spaceshipX - 10&#39;d1):spaceshipX;\nend</code></pre>'+
  '<p>Archived coursework based on existing game code. The files are excerpts of the project and do not include a complete build.</p>'+
  grid(['Space','Image','hsync','V_sync'].map(n=>file(n+'.v.txt',n+'.v · Verilog')))+file('space.xdc','VGA constraints · XDC')+
  link('https://github.com/nikkatsa7/SpaceInvadersFpgaGame','FPGA reference saved with my project · nikkatsa7')
  break
 case 'amazon':
  body=heading('Team lead duties · March 2020 – March 2023')+
  '<p>I worked in stowing, receiving and inventory replenishment. Regular stow handled a wider range of item sizes. Trans stow focused on smaller items, so the hourly targets were different.</p>'+
  '<table class="rates"><caption>Items per hour · from my records and recollection</caption><thead><tr><th>Stow</th><th>Target</th><th>Average</th><th>Peak</th></tr></thead><tbody><tr><th>Regular</th><td>105</td><td>500+</td><td>900</td></tr><tr><th>Trans</th><td>300</td><td>1,000+</td><td>1,100+</td></tr></tbody></table>'+
  '<p>My quality scores were usually 100%, with a low of 95%. The station photo captures a single reading.</p>'+
  grid([photo('stow.jpg','Stow station · rate display'),photo('reward.jpg','Avenue Bucks · $1 reward')])+
  heading('Keeping stations supplied')+
  '<p>I sorted totes by item size so stowers could place smaller items quickly without getting stuck on a bulky piece. While replenishing stations, I checked each person’s pace and the mix of items left in their totes. That helped me distribute the next load before anyone ran out.</p>'+
  heading('Coaching the team')+
  '<p>I helped coworkers practice the sequence while maintaining accuracy. When I earned break-room rewards, I sometimes passed them on to the teammates who had improved the most.</p>'
  break
 case 'coursework':
  body='<p>Selected completed coursework from my undergraduate studies. I earned 93 total credits, including dual credit through Alamo Colleges.</p>'+group('Alamo Colleges · 6 dual-credit hours',['Freshman Composition I · WRC 1013 · 3 hours','Freshman Composition II · WRC 1023 · 3 hours'])+
  group('Communication, humanities and social sciences',['Public Speaking and World Literature','U.S. History through the Civil War and Texas History','Introduction to American Politics and Macroeconomics','Academic Inquiry'])+
  group('University of the Incarnate Word',['Introduction to Engineering','Engineering Graphics','Calculus I and II (credit awarded)','Engineering Design CAD II','Statics and Dynamics','Applied Probability and Statistics for Engineers','Physics I and II with labs'])+group('University of Texas at San Antonio',['Computer Programming with Engineering Applications','Introduction to Computer Programming II','Discrete Mathematical Structures','Logic Design and Logic Design Lab','Network Theory','Digital Systems Design','Linear Algebra','Basic Chemistry and General Chemistry I','Electrical and Computer Engineering Lab I'])
 }
 openPanel(name,'<div class="evidence"><small>'+tag+'</small>'+body+'</div>')
}
for(const [id,[name,tag,description,img]] of Object.entries(records)){
 const b=document.createElement('button')
 b.innerHTML=(img?'<img class="thumb" loading="lazy" alt="" src="'+img+'">':'')+'<span class="body"><small>'+tag+'</small><b>'+name+' ↗</b><em>'+description+'</em></span>'
 b.className='card'
 b.onclick=()=>openEvidence(id)
 $('#shelf').append(b)
}
$('#sat1').onclick=()=>openEvidence('amazon')
if(Object.hasOwn(records,location.hash.slice(1)))openEvidence(location.hash.slice(1))
