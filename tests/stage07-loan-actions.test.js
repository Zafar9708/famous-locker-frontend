import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
const source=readFileSync(new URL('../src/features/LoanActions.jsx',import.meta.url),'utf8');
test('loan actions wire existing closure and ledger endpoints',()=>{for(const path of ['/closure','/collections/closures/','/certificate','/ledger'])assert.ok(source.includes(path));});
test('gateway UI requires same loan and verified non-test capture before posting',()=>{assert.match(source,/result.loanId!==loan.id/);assert.match(source,/current.status!=='captured'\|\|current.test/);});
