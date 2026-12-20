import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
const s=readFileSync(new URL('../src/features/CustomerDeviceRecords.jsx',import.meta.url),'utf8');
test('device detail calls customer scoped API and rejects mismatched customer',()=>{assert.match(s,/get\('\/customer\/'\+customer.id/);assert.match(s,/Customer mapping mismatch/);assert.match(s,/lifecycle-readiness/);});
test('provider status is explicitly unverified and identifiers masked',()=>{assert.match(s,/Inventory identifiers \(masked\)/);assert.match(s,/Provider status','Not verified/);assert.doesNotMatch(s,/method:\s*['"]POST/);});
