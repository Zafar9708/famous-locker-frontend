import test from 'node:test';
import assert from 'node:assert/strict';
import {identifierHelp,activeProducts,standardCategories} from '../src/modules/customers/registration/registration-catalog.js';
test('mobile category and inventory identifier policies are independent',()=>{
 assert.ok(standardCategories.includes('Mobile'));
 assert.match(identifierHelp({identifierType:'dual-imei'}),/IMEI 1 and IMEI 2/);
 assert.doesNotMatch(identifierHelp({identifierType:'serial'}),/IMEI/);
 assert.match(identifierHelp({identifierType:'quantity'}),/No IMEI or serial/);
 assert.equal(activeProducts([{status:'Active'},{status:'Inactive'}]).length,1);
});
