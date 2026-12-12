import {test} from 'node:test';
import assert from 'node:assert/strict';
import {generate} from '../src/questions.ts';
test('expanded generators produce expected answers',()=>{assert.equal(generate('ratio',0).answer,'2');
assert.equal(generate('percent',0).answer,'4');
assert.equal(generate('power',0).answer,'4');
assert.equal(generate('statistics',0).answer,'4');
assert.equal(generate('volume',0).answer,'12');
assert.equal(generate('scale',0).answer,'4');});
