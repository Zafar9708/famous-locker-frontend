import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
const s=readFileSync(new URL('../src/pages/Customers.jsx',import.meta.url),'utf8');
test('live customer form does not send derived identifiers',()=>{assert.match(s,/delete f.imei;delete f.imei2/);assert.match(s,/readOnly=\{ctx.mode==='live'\}/)});
test('live list supports unknown state and normalized registration date',()=>{assert.match(s,/\['Unknown'\]/);assert.match(s,/c.created \|\| String\(c.date\).slice/)});
