export const categories=['Mobile','Tablet','TV','Refrigerator','Washing Machine','Air Conditioner','Inverter','Battery','Laptop','Other'];
const aliases={'smart tv':'TV','normal tv':'TV','television':'TV','tv':'TV','ac':'Air Conditioner','air conditioner':'Air Conditioner','washing machine':'Washing Machine','washing':'Washing Machine','mobile phone':'Mobile','smartphone':'Mobile','mobiles':'Mobile','notebook':'Laptop','fridge':'Refrigerator','other products':'Other'};
export function categoryName(v){const s=String(v??'').trim().replace(/\s+/g,' '),k=s.toLowerCase();return aliases[k]||categories.find(c=>c.toLowerCase()===k)||s||'Other'}
export function uniqueCategories(values){return [...new Map([...categories,...values].map(v=>{const n=categoryName(v);return [n.toLowerCase(),n]})).values()]}
export function matchProducts(products,{q='',category='',brand='',stock='',sort='name'}={}){
 const term=q.trim().toLowerCase();return products.filter(p=>(!category||categoryName(p.category).toLowerCase()===category.toLowerCase())&&(!brand||String(p.brand).toLowerCase()===brand.toLowerCase())&&(!stock||stockState(p)===stock)&&[p.name,p.sku,p.brand,p.model,p.category,categoryName(p.category)].join(' ').toLowerCase().includes(term)).sort((a,b)=>sort==='price-asc'?a.price-b.price:sort==='price-desc'?b.price-a.price:sort==='stock'?a.stock-b.stock:String(a.name).localeCompare(String(b.name),'en-IN'))
}
export function stockState(p){return Number(p.stock)<=0?'Out of stock':Number(p.stock)<=Number(p.lowStock??5)?'Low stock':'In stock'}
export function identifierLabel(v){return ({quantity:'Quantity only',imei:'Single IMEI','dual-imei':'Dual IMEI',serial:'Serial number'})[v]||'Not specified'}
