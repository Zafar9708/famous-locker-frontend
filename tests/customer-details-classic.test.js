import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {exactCustomer,contactPayload} from '../src/modules/customers/classic-details/detail-policy.js';
const src=readFileSync(new URL('../src/modules/customers/classic-details/ClassicCustomerDetails.jsx',import.meta.url),'utf8');
const css=readFileSync(new URL('../src/modules/customers/classic-details/classic-details.css',import.meta.url),'utf8');
test('original profile hierarchy and actions remain intact',()=>{
 const anchors=['className="portrait"','Famous Communication','className="purple detailcard"','kind="orange"','kind="charcoal"','className="detailquick"','<CustomerOverview','<DeviceActionPanel','className="cl-secure-workspace"'];
 let last=-1;for(const anchor of anchors){const current=src.indexOf(anchor);assert.ok(current>last,anchor);last=current;}
 assert.match(src,/Provider status<\/dt><dd><span className="cl-badge">Not verified/);
 assert.match(src,/Official provider required/);
 assert.match(css,/@media\(max-width:480px\)/);
 assert.match(css,/\.cl-classic \.tablewrap\{[^}]*overflow-x:auto/);
});
test('secure sections match selected customer and preserve revision',()=>{
 assert.equal(exactCustomer({rows:[{_id:'another'}]},'selected'),null);
 assert.deepEqual(contactPayload({},3),{revision:3,nominee:null,references:[]});
 assert.throws(()=>contactPayload({ref0Name:'Partial entry'},3));
});
