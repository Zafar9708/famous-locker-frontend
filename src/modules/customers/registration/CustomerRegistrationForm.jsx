import React from 'react';
import {Empty} from '../../../components/UI.jsx';
import {Icon} from '../../../components/Icon.jsx';
import {canPage} from '../../../services/workspace.js';
import CustomerAvatar from '../components/CustomerAvatar.jsx';
import {activeProducts,standardCategories,unique,identifierHelp,isMobileCategory,validImei,same,OTHER} from './registration-catalog.js';
import './registration.css';

const DOC_LIMIT=2*1024*1024;
const photoTypes=['image/jpeg','image/png','image/webp'];
const docTypes=['application/pdf','image/jpeg','image/png'];
const readFile=file=>new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(String(r.result));r.onerror=()=>reject(Error('Could not read file'));r.readAsDataURL(file);});
const totalSize=docs=>docs.reduce((n,d)=>n+d.size,0);
function Input({label,required=false,hint,wide=false,...props}){return <label className={'cr-field'+(wide?' wide':'')}><span>{label}{required&&<b aria-hidden="true">*</b>}</span><input required={required} {...props}/>{hint&&<small>{hint}</small>}</label>;}
function Select({label,children,wide=false,...props}){return <label className={'cr-field'+(wide?' wide':'')}><span>{label}{props.required&&<b aria-hidden="true">*</b>}</span><select {...props}>{children}</select></label>;}
function Section({title,description,icon,children}){return <section className="cr-section"><header className="cr-section-head"><span className="cr-section-icon"><Icon name={icon} size={19}/></span><div><h2>{title}</h2>{description&&<p>{description}</p>}</div></header><div className="cr-section-body">{children}</div></section>;}
function Camera({mode,onClose,onCapture,remaining}){
 const dialog=React.useRef(null),video=React.useRef(null),stream=React.useRef(null);
 const [error,setError]=React.useState(''),[ready,setReady]=React.useState(false);
 React.useEffect(()=>{
  let alive=true;const d=dialog.current;d.showModal();
  (async()=>{try{
   if(!navigator.mediaDevices?.getUserMedia)throw Error('Camera requires localhost or a secure HTTPS connection.');
   const s=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:mode==='document'?'environment':'user'},width:{ideal:1280},height:{ideal:960}},audio:false});
   if(!alive){s.getTracks().forEach(t=>t.stop());return;}stream.current=s;video.current.srcObject=s;await video.current.play();if(alive)setReady(true);
  }catch(e){if(alive)setError(e.name==='NotAllowedError'?'Camera permission denied. Allow camera access in your browser, or use file upload.':e.message||'Camera unavailable.');}})();
  return()=>{alive=false;stream.current?.getTracks().forEach(t=>t.stop());if(d.open)d.close();};
 },[mode]);
 function capture(){
   const v=video.current;if(!v?.videoWidth){setError('Wait for the camera to load.');return;}
   const max=mode==='document'?1600:640,limit=mode==='document'?Math.min(remaining,700000):500000;
   if(limit<20000){setError('Attachment space is full. Remove a file first.');return;}
   const canvas=document.createElement('canvas');let scale=Math.min(1,max/v.videoWidth,max/v.videoHeight);
   for(let i=0;i<5;i++){canvas.width=Math.max(1,Math.round(v.videoWidth*scale));canvas.height=Math.max(1,Math.round(v.videoHeight*scale));canvas.getContext('2d').drawImage(v,0,0,canvas.width,canvas.height);const url=canvas.toDataURL('image/jpeg',.86-i*.08),base64=url.split(',')[1],size=Math.floor(base64.length*3/4)-(base64.endsWith('==')?2:base64.endsWith('=')?1:0);if(size<=limit){onCapture(url,{name:'camera-document-'+Date.now()+'.jpg',mime:'image/jpeg',size,base64});return;}scale*=.8;}
   setError('Photo exceeds the attachment limit. Try again with a smaller image.');
 }
 return <dialog ref={dialog} className="cr-camera-dialog" onCancel={e=>{e.preventDefault();onClose();}}><div className="cr-modal-head"><div><h2>{mode==='document'?'Capture document':'Capture customer photo'}</h2><p>{mode==='document'?'Keep all corners visible and text readable.':'Position the face in the centre.'}</p></div><button type="button" className="cr-icon-btn" aria-label="Close camera" onClick={onClose}>×</button></div><video ref={video} autoPlay playsInline muted onLoadedData={()=>setReady(true)}/>{error&&<p className="cr-error" role="alert">{error}</p>}<div className="cr-modal-actions"><button type="button" className="cr-btn secondary" onClick={onClose}>Cancel</button><button type="button" className="cr-btn" disabled={!ready} onClick={capture}><Icon name="camera" size={17}/> Capture photo</button></div></dialog>;
}
export default function CustomerRegistrationForm({ctx,editing=false}){
 const c=editing?ctx.s.customers.find(x=>x.id===ctx.selected):null;
 const products=activeProducts(ctx.s.products||[]);
 const initial=products.find(p=>String(p.id)===String(c?.interestedProductId||''));
 const canCreate=canPage(ctx.actor,'products');
 const [category,setCategory]=React.useState(initial?.category||''),[brand,setBrand]=React.useState(initial?.brand||''),[productId,setProduct]=React.useState(initial?.id||''),[newBrand,setNewBrand]=React.useState(''),[identifierType,setIdentifierType]=React.useState('quantity');
 const [imei1,setImei1]=React.useState(c?.reportedImei1||''),[imei2,setImei2]=React.useState(c?.reportedImei2||'');
 const [avatar,setAvatar]=React.useState(c?.avatar||''),[newPhoto,setNewPhoto]=React.useState(false),[documents,setDocuments]=React.useState([]),[error,setError]=React.useState(''),[saving,setSaving]=React.useState(false),[reading,setReading]=React.useState(false),[camera,setCamera]=React.useState('');
 const pending=React.useRef(false),errorRef=React.useRef(null);
 const mobile=isMobileCategory(category),creating=brand===OTHER||productId===OTHER;
 const brands=unique(products.filter(p=>same(p.category,category)).map(p=>p.brand));
 const models=products.filter(p=>same(p.category,category)&&same(p.brand,brand));
 const selected=products.find(p=>String(p.id)===String(productId));
 const busy=saving||reading||ctx.busy;
 React.useEffect(()=>{if(error)errorRef.current?.scrollIntoView({block:'nearest',behavior:'smooth'});},[error]);
 function changeCategory(v){setCategory(v);setBrand('');setProduct('');setNewBrand('');setIdentifierType(isMobileCategory(v)?'dual-imei':'quantity');setImei1('');setImei2('');}
 function changeBrand(v){setBrand(v);setProduct(v===OTHER?OTHER:'');setNewBrand('');setImei1('');setImei2('');}
 function changeProduct(v){setProduct(v);setImei1('');setImei2('');}
 async function choosePhoto(e){const f=e.target.files?.[0];e.target.value='';if(!f)return;setError('');if(!photoTypes.includes(f.type)||!f.size||f.size>500000){setError('Choose JPEG, PNG or WebP under 500 KB.');return;}setReading(true);try{setAvatar(await readFile(f));setNewPhoto(true);}catch(e){setError(e.message);}finally{setReading(false);}}
 async function chooseDocuments(e){const files=Array.from(e.target.files||[]);e.target.value='';if(!files.length)return;setError('');if(documents.length+files.length>5||files.some(f=>!docTypes.includes(f.type)||!f.size||f.name.length>120)||totalSize(documents)+totalSize(files)>DOC_LIMIT){setError('Choose up to five PDF, JPG or PNG files; combined size 2 MB maximum.');return;}setReading(true);try{const next=await Promise.all(files.map(async f=>({name:f.name,mime:f.type,size:f.size,base64:(await readFile(f)).split(',')[1]})));setDocuments(d=>[...d,...next]);}catch(e){setError(e.message);}finally{setReading(false);}}
 function onCapture(url,doc){if(camera==='photo'){setAvatar(url);setNewPhoto(true);}else if(documents.length<5&&totalSize(documents)+doc.size<=DOC_LIMIT){setDocuments(d=>[...d,doc]);}else{setError('Attachment limit reached.');}setCamera('');}
 async function submit(e){
  e.preventDefault();if(pending.current||reading)return;setError('');
  const form=Object.fromEntries(new FormData(e.currentTarget));
  form.pan=String(form.pan||'').trim().toUpperCase();form.identityPermission=form.identityPermission==='on';
  form.documents=documents.map(({name,mime,base64})=>({name,mime,base64}));if(newPhoto)form.avatar=avatar;else delete form.avatar;
  if(category&&(!brand||!productId)){setError('Select a brand and model, or clear the product category.');return;}
  if(creating){if(!canCreate){setError('Inventory write permission required.');return;}form.newProduct={category,brand:brand===OTHER?newBrand.trim():brand,name:form.newName,model:form.newModel,sku:form.newSku,cost:form.newCost,price:form.newPrice,identifierType:mobile?(identifierType==='imei'?'imei':'dual-imei'):(identifierType==='serial'?'serial':'quantity')};}
  else if(productId)form.productId=String(productId);else if(!editing||initial)form.productId='';else delete form.productId;
  for(const k of ['newName','newModel','newSku','newCost','newPrice'])delete form[k];
  if(mobile){if((imei1&&!validImei(imei1))||(imei2&&!validImei(imei2))||(imei2&&!imei1)||(imei1&&imei1===imei2)){setError('Enter valid 15-digit IMEI numbers. IMEI 2 must differ from IMEI 1.');return;}form.reportedImei1=imei1;form.reportedImei2=imei2;}
  if((form.pan||form.aadhaarLast4||documents.length)&&!form.identityPermission){setError('Confirm permission before saving identity references or documents.');return;}
  pending.current=true;setSaving(true);try{await ctx.run('customer.save',{form,id:c?.id},()=>ctx.go('customers'));}catch(e){setError(e.message||'Unable to save customer');}finally{pending.current=false;setSaving(false);}
 }
 if(editing&&!c)return <Empty>Customer not found</Empty>;
 return <div className="cr-page">
 <header className="cr-page-header"><div><button type="button" className="cr-back" onClick={()=>ctx.go('customers')}><Icon name="back" size={14}/> Customers</button><h1>{editing?'Edit customer':'Register new customer'}</h1><p>Manage customer details, identity documents and product information.</p></div><span className="cr-required-key"><b>*</b> Required fields</span></header>
 <form className="cr-form" onSubmit={submit}><div className="cr-layout"><div className="cr-main">
 <Section title="Personal information" icon="user" description="Customer name and contact details."><div className="cr-grid">
 <Input label="Full name" name="name" defaultValue={c?.name||''} maxLength={160} placeholder="Enter full name" required/>
 <Input label="Father’s name" name="fatherName" defaultValue={c?.fatherName||''} maxLength={160} placeholder="Enter father's name"/>
 <Input label="Mobile number" name="mobile" type="tel" inputMode="numeric" pattern="[6-9][0-9]{9}" maxLength={10} defaultValue={c?.mobile||''} placeholder="10-digit mobile number" required/>
 <Input label="Alternate mobile" name="alternate" type="tel" inputMode="numeric" pattern="[6-9][0-9]{9}" maxLength={10} defaultValue={c?.alternate||''} placeholder="Alternate contact number"/>
 <Input label="Email address" name="email" type="email" defaultValue={c?.email||''} maxLength={160} placeholder="name@example.com"/>
 <Input label="Occupation" name="occupation" defaultValue={c?.occupation||''} maxLength={100} placeholder="Enter occupation"/>
 </div></Section>
 <Section title="Residential address" icon="pin"><div className="cr-grid cr-address-grid"><label className="cr-field wide"><span>Full address</span><textarea name="address" rows={2} maxLength={500} defaultValue={c?.address||''} placeholder="House number, street, locality"/></label><Input label="City" name="city" defaultValue={c?.city||ctx.actor.city||''} maxLength={100} required/><Input label="State" name="state" defaultValue={c?.state||''} maxLength={100} placeholder="State"/><Input label="PIN code" name="pin" inputMode="numeric" pattern="[0-9]{6}" maxLength={6} defaultValue={c?.pin||''} placeholder="6 digits"/></div></Section>
 <Section title="Product details" icon="box" description="Choose an existing product or add a new catalogue item."><div className="cr-grid cr-product-grid">
 <Select label="Product category" value={category} onChange={e=>changeCategory(e.target.value)}><option value="">No product selected</option>{unique([...standardCategories,...products.map(p=>p.category)]).map(v=><option key={v}>{v}</option>)}</Select>
 <Select label="Brand / company" value={brand} disabled={!category} required={!!category} onChange={e=>changeBrand(e.target.value)}><option value="">Select brand</option>{brands.map(v=><option key={v}>{v}</option>)}{canCreate&&<option value={OTHER}>+ Other / add new brand</option>}</Select>
 {brand===OTHER?<label className="cr-field wide"><span>New brand name <b>*</b></span><input value={newBrand} onChange={e=>setNewBrand(e.target.value)} required maxLength={160} placeholder="e.g. Luminous, Amaron"/></label>:<Select label="Model / product" wide value={productId} disabled={!brand} required={!!brand} onChange={e=>changeProduct(e.target.value)}><option value="">Select model or SKU</option>{models.map(p=><option key={p.id} value={p.id}>{p.model||p.name} · {p.sku||p.name}</option>)}{canCreate&&<option value={OTHER}>+ Other / add new model</option>}</Select>}
 </div>
 {category&&!brands.length&&!canCreate&&<p className="cr-note">No products available in this category. Ask your inventory manager to add a product.</p>}
 {creating&&<div className="cr-new-product"><div className="cr-inline-title"><Icon name="plus" size={17}/> New catalogue product</div><p>The product and brand will be saved with this customer. Starting stock: 0.</p><div className="cr-grid"><Input label="Product name" name="newName" required maxLength={160} placeholder="e.g. Home inverter battery"/><Input label="Model / variant" name="newModel" required maxLength={160} placeholder="Model or capacity"/><Input label="SKU / product code" name="newSku" required maxLength={80} placeholder="Unique SKU"/><Select label="Inventory identifier" value={mobile?(identifierType==='imei'?'imei':'dual-imei'):(identifierType==='serial'?'serial':'quantity')} onChange={e=>setIdentifierType(e.target.value)}>{mobile?<><option value="dual-imei">Dual IMEI</option><option value="imei">Single IMEI</option></>:<><option value="quantity">Quantity only</option><option value="serial">Serial number</option></>}</Select><Input label="Purchase cost (₹)" name="newCost" type="number" min={0} step=".01" required placeholder="0.00"/><Input label="Selling price (₹)" name="newPrice" type="number" min={0} step=".01" required placeholder="0.00"/></div></div>}
 {selected&&<div className="cr-selected"><span className="cr-section-icon"><Icon name="box" size={20}/></span><div><strong>{selected.name}</strong><small>{selected.sku||selected.model}</small></div><div className="cr-stock">{Number.isFinite(selected.stock)?selected.stock+' in stock':'Catalogue item'}</div></div>}
 {mobile?<div className="cr-device-fields"><div className="cr-inline-title"><Icon name="phone" size={18}/> Mobile identifiers</div><div className="cr-grid"><Input label="IMEI 1" value={imei1} onChange={e=>setImei1(e.target.value.replace(/\D/g,''))} inputMode="numeric" pattern="[0-9]{15}" maxLength={15} placeholder="15-digit IMEI"/><Input label="IMEI 2 (optional)" value={imei2} onChange={e=>setImei2(e.target.value.replace(/\D/g,''))} inputMode="numeric" pattern="[0-9]{15}" maxLength={15} placeholder="15-digit IMEI"/></div><p className="cr-note">Recorded as customer-reported identifiers. Verified inventory assignment and device activation remain separate.</p></div>:selected&&<p className="cr-note">{identifierHelp(selected)}</p>}
 </Section></div>
 <aside className="cr-side">
 <Section title="Customer photo" icon="camera"><div className="cr-photo"><CustomerAvatar src={avatar} name={c?.name||'Customer'}/><span>{avatar?'Profile photo selected':'No photo selected'}</span></div><div className="cr-photo-actions"><button type="button" className="cr-btn secondary" onClick={()=>setCamera('photo')} disabled={busy}><Icon name="camera" size={17}/> {avatar?'Retake':'Open camera'}</button><label className="cr-upload"><Icon name="image" size={17}/> Upload<input type="file" accept="image/jpeg,image/png,image/webp" onChange={choosePhoto} disabled={busy}/></label></div><p className="cr-note cr-centre">JPG, PNG or WebP · max 500 KB</p></Section>
 <Section title="Identity documents" icon="file"><div className="cr-grid cr-identity-grid"><Input label="Aadhaar (last 4 digits)" name="aadhaarLast4" inputMode="numeric" pattern="[0-9]{4}" maxLength={4} placeholder={c?.aadhaarLast4?'Saved: XXXX XXXX '+c.aadhaarLast4:'XXXX'} /><Input label="PAN number" name="pan" autoComplete="off" pattern="[A-Za-z]{5}[0-9]{4}[A-Za-z]" maxLength={10} placeholder={c?.panLast4?'Saved: ******'+c.panLast4:'ABCDE1234F'}/></div>
 <p className="cr-note">Do not upload unmasked Aadhaar. PAN and documents are encrypted; identity verification is separate.</p>
 <div className="cr-doc-zone"><span className="cr-doc-icon"><Icon name="file" size={25}/></span><strong>Supporting documents</strong><small>PDF, JPG, PNG · 5 files · 2 MB total</small><div className="cr-photo-actions"><label className="cr-upload"><Icon name="file" size={17}/> Browse files<input type="file" multiple accept="application/pdf,image/jpeg,image/png" onChange={chooseDocuments} disabled={busy||documents.length>=5}/></label><button type="button" className="cr-btn secondary" disabled={busy||documents.length>=5||DOC_LIMIT-totalSize(documents)<20000} onClick={()=>setCamera('document')}><Icon name="camera" size={17}/> Scan with camera</button></div></div>
 {documents.length>0&&<><p className="cr-doc-count">{documents.length}/5 files · {Math.ceil(totalSize(documents)/1024)} KB of 2048 KB</p><ul className="cr-doc-list">{documents.map((d,i)=><li key={i}>{d.mime.startsWith('image/')?<img src={'data:'+d.mime+';base64,'+d.base64} alt="Attachment preview"/>:<span className="cr-file-icon"><Icon name="file" size={18}/></span>}<div><strong title={d.name}>{d.name}</strong><small>{Math.ceil(d.size/1024)} KB</small></div><button type="button" aria-label={'Remove '+d.name} className="cr-icon-btn" onClick={()=>setDocuments(v=>v.filter((_,j)=>j!==i))} disabled={busy}><Icon name="trash" size={17}/></button></li>)}</ul></>}
 {editing&&<p className="cr-note">Existing attachments remain saved in the customer record.</p>}
 <label className="cr-check"><input type="checkbox" name="identityPermission"/><span>I have permission to record the identity references and supporting documents.</span></label>
 </Section></aside></div>
 {error&&<p ref={errorRef} className="cr-error" role="alert">{error}</p>}
 <footer className="cr-footer"><p><Icon name="lock" size={16}/> Customer registration does not post a sale or deduct stock.</p><div className="cr-actions"><button type="button" className="cr-btn secondary" onClick={()=>ctx.go('customers')} disabled={saving}>Cancel</button><button type="submit" className="cr-btn primary" disabled={busy}><Icon name="check" size={18}/>{saving?'Saving…':editing?'Save changes':'Register customer'}</button></div></footer>
 </form>{camera&&<Camera mode={camera} remaining={DOC_LIMIT-totalSize(documents)} onClose={()=>setCamera('')} onCapture={onCapture}/>}</div>;
}
