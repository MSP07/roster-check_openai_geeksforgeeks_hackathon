const test = require('node:test');
const assert = require('node:assert/strict');
const api = require('./core.js');
test('exact identifiers reveal a collision and the lost ID',()=>{const r=api.compare('id,name\n00123,A\n123,B','id,name\n123,A\n123,B','id');assert.deepEqual(r.missing,['00123']);assert.deepEqual(r.duplicate,['123']);assert.equal(r.safe,false)});
test('row reorder and ordinary edits are safe',()=>assert.equal(api.compare('id,name\n001,A\n2,B','name,id\nC,2\nA,001','id').safe,true));
test('quoted CSV preserves commas, quotes and newlines',()=>assert.deepEqual(api.csv('id,n\r\n01,"A, ""B""\nC"'),[['id','n'],['01','A, "B"\nC']]));
test('long IDs retain precision and distinctness',()=>assert.equal(api.compare('id\n12345678901234567','id\n12345678901234568','id').safe,false));
test('missing or duplicate headers and blank IDs fail closed',()=>{for(const x of ['other\nX','id,id\n1,1','id,name\n,A'])assert.throws(()=>api.compare('id\n1',x,'id'))});
