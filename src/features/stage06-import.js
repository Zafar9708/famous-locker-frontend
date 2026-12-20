export function parseStockCsv(text,type){
 if(typeof text!== 'string'||text.length>65536)throw Error('CSV limit 64 KB');
 const rows=[];let row=[],field='',quoted=false,closed=false;
 for(const c of text.replace(/^\uFEFF/,'').replace(/\r\n/g,'\n')){
 if(quoted){if(c==='"'){quoted=false;closed=true;}else field+=c;continue;}
 if(closed&&c==='"'){field+='"';quoted=true;closed=false;continue;}
 if(c===','||c==='\n'){row.push(field);field='';closed=false;if(c==='\n'){rows.push(row);row=[];}continue;}
 if(closed)throw Error('Invalid quoted CSV');if(c==='"'){if(field)throw Error('Invalid quote');quoted=true;}else field+=c;
 }
 if(quoted)throw Error('Unclosed CSV quote');if(field||row.length||closed){row.push(field);rows.push(row);}
 if(rows.shift()?.join(',')!=='quantity,identifier1,identifier2')throw Error('Use the provided CSV template');
 const seen=new Set();let total=0;const result=rows.filter(r=>r.some(Boolean)).map((r,i)=>{const error=m=>{throw Error(`Row ${i+2}: ${m}`)};if(r.length!==3||!/^\d+$/.test(r[0]))error('Invalid columns or quantity');const quantity=Number(r[0]);const identifiers=r.slice(1).map(v=>v.trim()).filter(Boolean);if(!Number.isSafeInteger(quantity)||quantity<1||(total+=quantity)>100)error('Maximum 100 units per import');if(identifiers.length!==({quantity:0,imei:1,'dual-imei':2,serial:1}[type])||(type!=='quantity'&&quantity!==1))error('Incorrect identifiers or quantity');for(const v of identifiers){if(seen.has(v.toUpperCase()))error('Duplicate identifier');seen.add(v.toUpperCase());}return {quantity,identifiers};});if(!result.length)throw Error('No stock rows');return result;
}

// Read a single-sheet .xlsx stock template, including Excel's compressed ZIP and
// shared strings. No formulas, external references, macros or unbounded inflation.
const XML_NS='http://schemas.openxmlformats.org/spreadsheetml/2006/main';
const utf8=new TextDecoder('utf-8',{fatal:true});
const MAX_XML=512*1024;
function crc32(bytes){let c=0xffffffff;for(const b of bytes){c^=b;for(let i=0;i<8;i++)c=(c>>>1)^((c&1)?0xedb88320:0);}return(c^0xffffffff)>>>0;}
export async function stockWorkbookFiles(input){
 const bytes=input instanceof Uint8Array?input:new Uint8Array(input);if(bytes.length>512*1024||bytes.length<22)throw Error('Workbook must be at most 512 KB');
 const v=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength),u16=i=>v.getUint16(i,true),u32=i=>v.getUint32(i,true);let end=bytes.length-22;while(end>=0&&u32(end)!==0x06054b50)end--;if(end<0||end+22+u16(end+20)!==bytes.length||u16(end+4)||u16(end+6)||u16(end+8)!==u16(end+10))throw Error('Invalid workbook ZIP');
 const count=u16(end+10),offset=u32(end+16),size=u32(end+12);if(count<1||count>200||offset+size!==end)throw Error('Unsupported workbook ZIP');
 const files=new Map(),seen=new Set(),wanted=new Set(['xl/workbook.xml','xl/_rels/workbook.xml.rels','xl/worksheets/sheet1.xml','xl/sharedStrings.xml']);let pos=offset;
 for(let j=0;j<count;j++){if(pos+46>end||u32(pos)!==0x02014b50)throw Error('Invalid workbook directory');const flags=u16(pos+8),method=u16(pos+10),crc=u32(pos+16),compressed=u32(pos+20),length=u32(pos+24),nameLength=u16(pos+28),extra=u16(pos+30),comment=u16(pos+32),local=u32(pos+42);if(pos+46+nameLength+extra+comment>end||flags&1)throw Error('Encrypted or malformed workbook');const name=utf8.decode(bytes.subarray(pos+46,pos+46+nameLength));pos+=46+nameLength+extra+comment;if(seen.has(name))throw Error('Duplicate workbook entry');seen.add(name);if(/vbaProject|externalLinks/i.test(name))throw Error('Macros and external workbook links are not supported');if(!wanted.has(name))continue;
 if(length>MAX_XML||!([0,8].includes(method))||local+30>offset||u32(local)!==0x04034b50||u16(local+8)!==method)throw Error('Unsupported workbook entry');const ln=u16(local+26),le=u16(local+28),start=local+30+ln+le;if(start+compressed>offset||utf8.decode(bytes.subarray(local+30,local+30+ln))!==name)throw Error('Invalid workbook entry');const packed=bytes.subarray(start,start+compressed);let data=packed;
 if(method===8){const reader=new Blob([packed]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();const chunks=[];let total=0;try{while(true){const {done,value}=await reader.read();if(done)break;total+=value.length;if(total>MAX_XML||total>length){await reader.cancel();throw Error('Workbook inflation limit exceeded');}chunks.push(value);}}finally{reader.releaseLock();}data=new Uint8Array(total);let i=0;for(const chunk of chunks){data.set(chunk,i);i+=chunk.length;}}
 if(data.length!==length||crc32(data)!==crc)throw Error('Workbook integrity check failed');files.set(name,utf8.decode(data));}
 if(pos!==end)throw Error('Invalid workbook directory size');return files;
}
function xmlDoc(text){if(typeof text!=='string'||/<!\s*(?:DOCTYPE|ENTITY)/i.test(text))throw Error('Invalid workbook XML');const doc=new DOMParser().parseFromString(text,'application/xml');if(doc.getElementsByTagName('parsererror').length)throw Error('Malformed workbook XML');return doc;}
function nodes(n,tag){return [...n.getElementsByTagNameNS(XML_NS,tag)];}
export async function parseStockXlsx(input,type){
 const files=await stockWorkbookFiles(input),book=xmlDoc(files.get('xl/workbook.xml')),rels=xmlDoc(files.get('xl/_rels/workbook.xml.rels')),sheets=nodes(book,'sheet');if(sheets.length!==1)throw Error('Use a single-sheet stock template');const relationship=sheets[0].getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships','id');const target=[...rels.getElementsByTagNameNS('http://schemas.openxmlformats.org/package/2006/relationships','Relationship')].find(x=>x.getAttribute('Id')===relationship);if(!target||target.getAttribute('TargetMode')==='External'||!['worksheets/sheet1.xml','/xl/worksheets/sheet1.xml'].includes(target.getAttribute('Target')))throw Error('Use the provided stock worksheet');
 const shared=files.has('xl/sharedStrings.xml')?nodes(xmlDoc(files.get('xl/sharedStrings.xml')),'si').map(si=>nodes(si,'t').map(t=>t.textContent).join('')):[];const sheet=xmlDoc(files.get('xl/worksheets/sheet1.xml'));if(nodes(sheet,'f').length)throw Error('Formula cells are not supported');const rows=[];let last=0;
 for(const row of nodes(sheet,'row')){const r=Number(row.getAttribute('r'));if(!Number.isSafeInteger(r)||r<=last||r>101)throw Error('Workbook supports at most 100 stock rows');last=r;const cells=['','',''];const used=new Set();for(const c of nodes(row,'c')){const ref=c.getAttribute('r')||'',m=ref.match(/^([ABC])([1-9]\d*)$/);if(!m||Number(m[2])!==r)throw Error(`Row ${r}: use only columns A–C`);const col=m[1].charCodeAt(0)-65,t=c.getAttribute('t'),value=nodes(c,'v')[0]?.textContent??'';if(used.has(col))throw Error(`Row ${r}: duplicate cell`);used.add(col);if(t==='inlineStr')cells[col]=nodes(c,'t').map(x=>x.textContent).join('');else if(t==='s'){if(!/^\d+$/.test(value)||shared[Number(value)]===undefined)throw Error(`Row ${r}: invalid shared string`);cells[col]=shared[Number(value)];}else if(t===null||t==='n'){if(col>0&&value&&!/^\d{1,15}$/.test(value))throw Error(`Row ${r}: format identifiers as text`);cells[col]=value;}else throw Error(`Row ${r}: unsupported cell type`);}rows.push(cells);}
 const csv=rows.map(r=>r.map(x=>'"'+x.replaceAll('"','""')+'"').join(',')).join('\n');return parseStockCsv(csv,type);
}
