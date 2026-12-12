import {test} from 'node:test';
import assert from 'node:assert/strict';
import {generate} from '../src/questions.ts';
test('root seed zero',()=>assert.equal(generate('root',0).answer,'2'));
test('function seed zero',()=>assert.equal(generate('function',0).answer,'8'));
test('sequence seed zero',()=>assert.equal(generate('sequence',0).answer,'8'));
test('inequality seed zero',()=>assert.equal(generate('inequality',0).answer,'2'));
test('system seed zero',()=>assert.equal(generate('system',0).answer,'2'));
test('translation seed zero',()=>assert.equal(generate('translation',0).answer,'4'));