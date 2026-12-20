import test from 'node:test';
import assert from 'node:assert/strict';
import {customerStatus,indianMobile,whatsappContact,requestDeviceReview,takeDeviceReview} from '../src/modules/customers/utils/customerView.js';
test('unregistered devices are not shown as pending',()=>assert.equal(customerStatus({status:'Pending',deviceCount:0},'live'),'Not registered'));
test('unknown or unverified provider never shown as locked',()=>assert.equal(customerStatus({status:'Locked',deviceCount:1,providerVerified:false},'live'),'Unknown'));
test('actual local enrollment pending remains pending',()=>assert.equal(customerStatus({status:'Pending',statusSource:'local-workflow',deviceCount:1},'live'),'Pending'));
test('Indian mobile normalized and invalid rejected',()=>{assert.equal(indianMobile('+91 98765 43210'),'919876543210');assert.equal(indianMobile('1234567890'),'');assert.equal(indianMobile('9876543210abc'),'');});
test('WhatsApp never externally directs demo or unverified numbers',()=>{const c={mobile:'9876543210',mobileVerified:true};assert.equal(whatsappContact(c,'Famous Communication DEMO','live').url,'');assert.equal(whatsappContact({...c,mobileVerified:false},'Business','live').url,'');assert.match(whatsappContact(c,'Business','live').url,/^https:\/\/wa.me\/919876543210\?text=/);});
test('device review navigation consumes only matching request',()=>{let route;requestDeviceReview({go:(p,id)=>route=[p,id]},'a');assert.deepEqual(route,['details','a']);assert.equal(takeDeviceReview('a'),true);assert.equal(takeDeviceReview('a'),false)});