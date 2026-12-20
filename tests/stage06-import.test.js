import test from 'node:test';import assert from 'node:assert/strict';import {parseStockCsv} from '../src/features/stage06-import.js';
const h='quantity,identifier1,identifier2\n';
test('CSV imports preserve leading zero identifiers',()=>assert.deepEqual(parseStockCsv(h+'1,00001,\n','serial'),[{quantity:1,identifiers:['00001']}]));
test('quoted fields and template header',()=>assert.deepEqual(parseStockCsv('"quantity","identifier1","identifier2"\r\n1,"A,B",\r\n','serial'),[{quantity:1,identifiers:['A,B']}]));
test('invalid batch fails without returning partial rows',()=>{assert.throws(()=>parseStockCsv(h+'1,A,\n1,a,','serial'),/Duplicate/);assert.throws(()=>parseStockCsv(h+'101,,','quantity'));assert.throws(()=>parseStockCsv(h+'1,"A,','serial'));});

import {stockWorkbookFiles} from '../src/features/stage06-import.js';
import {makeXlsx} from '../src/features/xlsx.js';
test('stock workbook reader validates generated Excel ZIP and rejects corruption',async()=>{const bytes=makeXlsx([['quantity','identifier1','identifier2'],[1,'SERIAL-X','']]);const files=await stockWorkbookFiles(bytes);assert.match(files.get('xl/worksheets/sheet1.xml'),/SERIAL-X/);const copy=bytes.slice();const offset=new TextDecoder().decode(copy).indexOf('SERIAL-X');assert.ok(offset>0);copy[offset]=90;await assert.rejects(stockWorkbookFiles(copy),/integrity/);});
