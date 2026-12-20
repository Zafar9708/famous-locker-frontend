// Standard Code 39 subset (hexadecimal product record IDs, start/stop asterisk).
const enc={'0':0x034,'1':0x121,'2':0x061,'3':0x160,'4':0x031,'5':0x130,'6':0x070,'7':0x025,'8':0x124,'9':0x064,A:0x109,B:0x049,C:0x148,D:0x019,E:0x118,F:0x058,'*':0x094};
export function barcodeId(value){const id=String(value).trim().toUpperCase();if(!/^[0-9A-F]{24}$/.test(id))throw Error('Scan a 24-character product barcode');return id;}
export function barcode39(value){const id=barcodeId(value),bars=[];let width=10;for(const ch of '*'+id+'*'){for(let i=0;i<9;i++){const w=enc[ch]&(1<<(8-i))?3:1;if(i%2===0)bars.push({x:width,w});width+=w;}width++;}return {id,bars,width:width+10};}
