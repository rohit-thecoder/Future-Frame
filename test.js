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
