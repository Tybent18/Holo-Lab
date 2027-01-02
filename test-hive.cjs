const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const load=path=>fs.readFileSync(path,'utf8')
const folder=fs.existsSync('dist/app.js')?'dist/':''
const read=path=>load(folder+path)
const fake=()=>({children:[],style:{},append(b){this.children.push(b)},replaceChildren(){this.children=[]},showModal(){this.open=true},setAttribute(){},getContext(){return {clearRect(){},beginPath(){},moveTo(){},arc(){},fill(){}}},classList:{toggle(){}}})
for(const hash of ['','#drone-hive']){
 const dom={},document={querySelector:s=>dom[s]??=fake(),querySelectorAll:()=>[],createElement:fake}
 vm.runInNewContext(read('app.js'),{document,location:{hash},requestAnimationFrame(){},matchMedia:()=>({matches:true})})
 if(!hash)dom['.grid'].children[2].onclick()
 assert(dom.dialog.open)
 assert.match(dom['#content'].innerHTML,/253/)
 assert.match(dom['#content'].innerHTML,/previews\/deployment.mp4/)
 for(const [i,file] of [[2,'deployment'],[7,'arcade']]){
  assert(dom['.grid'].children[i].innerHTML.includes('previews/'+file+'.jpg'))
  for(const ext of ['jpg','mp4'])assert(fs.existsSync(folder+'previews/'+file+'.'+ext))
 }
 assert.match(dom['#content'].innerHTML,/drone-hive\/index.html/)
}
{
 const dom={},document={querySelector:s=>dom[s]??=fake(),querySelectorAll:()=>[],createElement:fake}
 vm.runInNewContext(read('app.js'),{document,location:{hash:'#arcade'},requestAnimationFrame(){},matchMedia:()=>({matches:true})})
 for(const text of ['previews/arcade.mp4','Play Obsidian Arcade','showcase.html'])assert(dom['#content'].innerHTML.includes(text))
}
const html=read('drone-hive/index.html')
for(const m of html.matchAll(/(?:src|href)="([^"]+)"/g))if(!m[1].includes(':'))read('drone-hive/'+m[1].split('#')[0])
for(const [query,swaps,exposed] of [['',0,0],['stale',0,4],['service',4,0]]){
 const dom={},queue=[],document={getElementById(id){return dom[id]??={style:{},scrollIntoView(){},classList:{toggle(){},add(){},remove(){}}}},addEventListener(){},querySelectorAll(){return []}}
 const ctx=vm.createContext({document,localStorage:{getItem(){return 'done'}},URLSearchParams,location:{search:'?case='+query},requestAnimationFrame:f=>queue.push(f),innerWidth:390})
 for(const k of ['hangar','engine','play','game'])vm.runInContext(read('drone-hive/'+k+'.js'),ctx)
 queue.forEach(f=>f())
 const result=vm.runInContext('report()',ctx)
 assert.equal(result.storage.swaps,swaps)
 assert.equal(result.storage.exposed,exposed)
 assert.equal(result.assumptions.years,query?12:0)
}
const data=read('routes.csv').trim().split('\n').slice(1).map(x=>x.split(',').map(Number))
assert.equal(data.length,1536)
for(const [i,n] of [219,253,171].entries()){
 const rows=data.filter(r=>r[1]===(i+1)/4&&r[2])
 assert.equal(rows.filter(r=>r[3]).length,104)
 assert.equal(rows.filter(r=>r[3]&&!r[4]).length,0)
 assert.equal(rows.filter(r=>r[4]).length,n)
}
console.log('Portfolio panel, links, aging replays and before/after counts passed')
