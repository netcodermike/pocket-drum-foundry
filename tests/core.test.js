import {test} from 'node:test';import assert from 'node:assert/strict';import * as c from '../src/core.js';
test('swing delays offbeats and malformed files reject',()=>{assert.equal(c.stepTime(1,120,0),.125);assert.equal(c.stepTime(1,120,.2),.15);assert.equal(c.validate(c.initial).length,3);assert.throws(()=>c.validate([[1]]));assert.throws(()=>c.stepTime(0,0,0))});
