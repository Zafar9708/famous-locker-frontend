import test from 'node:test';
import assert from 'node:assert/strict';
import {same,validImei,isMobileCategory,unique,OTHER} from '../src/modules/customers/registration/registration-catalog.js';
test('catalogue filters use case-insensitive category matching and stable brand selection',()=>{
 assert.ok(same('Battery','battery'));
 assert.equal(unique(['Exide','EXIDE','Amaron']).length,2);
 assert.ok(isMobileCategory('Mobile Phones'));
 assert.ok(!isMobileCategory('Battery'));
 assert.ok(!isMobileCategory('Air Conditioner'));
 assert.equal(OTHER,'__add_new__');
});
test('mobile identifiers use the IMEI checksum rather than accepting any 15 digits',()=>{
 assert.ok(validImei('490154203237518'));
 assert.ok(validImei('356938035643809'));
 assert.ok(!validImei('490154203237519'));
 assert.ok(!validImei('000000000000000'));
 assert.ok(!validImei('1234'));
});
