const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const base=fs.existsSync('dist/app.js')?'dist/':''
const read=f=>fs.readFileSync(base+f,'utf8')
const node=()=>({children:[],style:{},append(e){this.children.push(e)},replaceChildren(){this.children=[]},showModal(){this.open=true},setAttribute(){},getContext(){return {clearRect(){},beginPath(){},moveTo(){},arc(){},fill(){}}},classList:{toggle(){}}})
const dom={},document={querySelector:q=>dom[q]??=node(),querySelectorAll:()=>[],createElement:node}
const ctx=vm.createContext({document,location:{hash:'#nexys'},requestAnimationFrame(){},matchMedia:()=>({matches:true})})
for(const file of ['app.js','collection.js'])vm.runInContext(read(file),ctx)
assert.equal(dom['#title'].textContent,'Nexys FPGA')
const assets=new Set()
const panels=dom['#shelf'].children.map(b=>{
 b.onclick()
 const s=dom['#content'].innerHTML
 for(const [,path] of (s+b.innerHTML).matchAll(/(?:src|href|poster)="((?!https:)[^"#]+)/g)){
  assert(fs.statSync(base+path).size>0,path)
  assets.add(path)
 }
 return s
})
assert.equal(panels.length,11)
assert.equal(panels[0].match(/youtube.com/g).length,4)
assert.equal(panels[2].match(/<video/g).length,2)
assert.equal(panels[3].match(/wiring-/g).length,9)
assert.equal(panels[4].match(/\.dwg/g).length,6)
assert.equal(panels[7].match(/pdf#page/g).length,23)
assert(!/Starlore|Rhinehart|#ideas|Concepts/i.test(read('lab.js')+read('index.html')))
for(const f of fs.readdirSync(base+'archive'))assert(assets.has('archive/'+f),f)
for(const [,id] of read('lab.js').matchAll(/recordTile\('([^']+)'\)/g))assert(vm.runInContext('recordTile("'+id+'")[0]',ctx))
dom['.grid'].children[1].onclick()
assert.equal(dom['#content'].innerHTML,panels[0])
assert(panels[4].includes('angler'))
assert(panels[5].includes('lab-methods.pdf'))
assert(panels[8].includes('WRC 1023'))
assert(panels[9].includes('Space.v.txt'))
dom['#sat1'].onclick()
assert.equal(dom['#content'].innerHTML,panels[10])
console.log('Eleven archive panels and all local file links passed')
