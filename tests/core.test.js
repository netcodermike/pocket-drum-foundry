import {test} from 'node:test';import assert from 'node:assert/strict';import * as c from '../src/core.js';
test('swing delays offbeats and malformed files reject',()=>{assert.equal(c.stepTime(1,120,0),.125);assert.ok(Math.abs(c.stepTime(1,120,.2)-.15)<1e-12);assert.equal(c.validate(c.initial).length,3);assert.throws(()=>c.validate([[1]]));assert.throws(()=>c.stepTime(0,0,0))});

test('rejects invalid or non-finite timing and malformed rows without changing the pattern',()=>{
  for(const args of [[NaN,110,0],[0,NaN,.2],[0,110,NaN],[16,110,.2]]) assert.throws(()=>c.stepTime(...args),RangeError);
  const sparse=structuredClone(c.initial); delete sparse[0][0];
  assert.throws(()=>c.validate(sparse),TypeError);
  assert.throws(()=>c.validate([null,...c.initial.slice(1)]),TypeError);
});
