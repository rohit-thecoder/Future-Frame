import test from 'node:test'
import assert from 'node:assert/strict'
import {plan,progress} from './plan.js'
import {creator} from './personal.js'
import {result} from './api/vision.js'
const run=(p={},gs=creator)=>plan(gs,{hours:10,busy:0,rest:0,n:6,end:'2027-01-10',days:[1,2,3,4,5],...p},new Date(2027,0,4))
test('capacity',()=>assert.equal(run().cap,10))
test('date',()=>assert.equal(run().work[0].date,'2027-01-04'))
test('break',()=>assert.equal(run({rest:1}).cap,0))
test('priority',()=>assert.equal(run({n:1}).work.length,6))
test('shared tasks',()=>assert.equal(run({},[creator[0],creator[0]]).work.length,6))
test('progress',()=>assert.equal(progress(creator[0]),0))
test('comparison',()=>assert.equal(run({busy:4}).cap,6))
test('invalid AI',()=>assert.equal(result.safeParse({}).success,false))
import handler from './api/vision.js'
async function checkAI(t,action,replies,keys={}){
 const saved=process.env
 process.env={GEMINI_API_KEY:'mock',GROQ_API_KEY:'mock',REQUEST_LIMIT:'100',...keys}
 t.after(()=>{process.env=saved})
 const urls=[]
 t.mock.method(globalThis,'fetch',async url=>{
  urls.push(url)
  const v=replies.shift()
  return typeof v==='number'?new Response(null,{status:v}):Response.json(v)
 })
 const res={code:200,setHeader(){},status(n){this.code=n;return this},end(){},json(x){this.value=x}}
 await handler({method:'POST',headers:{'content-type':'application/json'},body:{action,input:JSON.stringify(action==='image'?'study desk':{dream:'study'})}},res)
 return {...res,urls}
}
const answer=JSON.stringify({message:'Try this',goals:[]})
const groq={choices:[{message:{content:answer}}]}
const gem=parts=>({candidates:[{content:{parts}}]})
test('Gemini primary',async t=>{
 const r=await checkAI(t,'chat',[gem([{text:answer}])])
 assert.equal(r.value.provider,'Gemini')
 assert.match(r.urls[0],/gemini-3.5-flash-lite/)
})
test('rate limited primary falls back',async t=>{
 const r=await checkAI(t,'explain',[429,groq])
 assert.equal(r.value.provider,'Groq')
 assert.equal(r.urls.length,2)
})
test('invalid response falls back',async t=>assert.equal((await checkAI(t,'chat',[gem([{text:'{}'}]),groq])).value.provider,'Groq'))
test('Groq alone',async t=>assert.equal((await checkAI(t,'chat',[groq],{GEMINI_API_KEY:''})).urls.length,1))
test('no credentials',async t=>assert.equal((await checkAI(t,'chat',[],{GEMINI_API_KEY:'',GROQ_API_KEY:''})).code,503))
test('disabled images',async t=>assert.equal((await checkAI(t,'image',[])).code,403))
test('Gemini image',async t=>assert.equal((await checkAI(t,'image',[gem([{inlineData:{mimeType:'image/png',data:'YWJj'}}])],{ENABLE_IMAGES:'true'})).value.image,'data:image/png;base64,YWJj'))
test('reject incomplete plans',async t=>assert.equal((await checkAI(t,'generate',[gem([{text:answer}]),groq])).code,502))
