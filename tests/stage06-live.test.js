import test from 'node:test';import assert from 'node:assert/strict';import {stockPayload} from '../src/features/catalogue-live-policy.js';
test('dual identifier stock input preserves both IDs',()=>assert.deepEqual(stockPayload({kind:'in',quantity:'1',reason:'Purchase',identifiers:'123,456'},'dual-imei').identifiers,[['123','456']]));
test('duplicate units and wrong counts rejected',()=>{assert.throws(()=>stockPayload({kind:'in',quantity:'2',reason:'Purchase',identifiers:'X\nX'},'serial'));assert.throws(()=>stockPayload({kind:'in',quantity:'1',reason:'Purchase',identifiers:'X'},'dual-imei'));});
test('release requires real reservation ID',()=>assert.throws(()=>stockPayload({kind:'release',quantity:1,reason:'Release',reservationId:'bad'},'serial')));
