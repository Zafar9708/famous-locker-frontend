import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
const s=readFileSync(new URL('../src/features/CustomerDeviceRecords.jsx',import.meta.url),'utf8');
test('refresh explicitly reloads local workspace and never claims provider sync',()=>{assert.match(s,/await ctx.refreshWorkspace\(\)/);assert.match(s,/does not contact a device provider/);assert.match(s,/Last verified device sync','Unavailable/);assert.match(s,/Online\/offline','Unknown/)});
