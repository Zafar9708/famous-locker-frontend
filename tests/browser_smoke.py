from playwright.sync_api import sync_playwright
from pathlib import Path
import base64, mimetypes
assets={str(f.relative_to(Path("offline"))):"data:"+(mimetypes.guess_type(f.name)[0] or "application/octet-stream")+";base64,"+base64.b64encode(f.read_bytes()).decode() for f in Path("offline/assets").rglob("*") if f.is_file()}
def images(pg):
 pg.evaluate("""assets=>{for(const el of document.querySelectorAll('img')){const src=el.getAttribute('src');if(assets[src])el.src=assets[src]}}""",assets)
 pg.wait_for_timeout(100)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']); errors=[]
 for role,mobile in [('Admin','6000000001'),('Super Distributor','6000000002'),('Distributor','6000000003'),('Retailer','6000000004'),('Staff','6000000005'),('Customer','6001000100')]:
  ctx=b.new_context(viewport={'width':390 if role=='Retailer' else 1440,'height':844 if role=='Retailer' else 1000}); pg=ctx.new_page();pg.on('pageerror',lambda e:errors.append(str(e)));pg.set_content('<html><head></head><body><div id="root"></div></body></html>');pg.add_style_tag(content=Path('offline/app.css').read_text());pg.evaluate("""()=>{for(const key of ['localStorage','sessionStorage']){const m=new Map();Object.defineProperty(window,key,{value:{getItem:k=>m.get(k)||null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k)}})}}""");pg.add_script_tag(content=Path('offline/app.js').read_text());pg.locator('select').select_option(role);pg.locator('input[type=tel]').fill(mobile);pg.locator('input[type=password]').fill('Famous@123');pg.get_by_role('button',name='Login',exact=True).click();pg.locator('.app').wait_for(); assert pg.get_by_placeholder('Search your workspace').count()==1; print(role,'login pass',flush=True)
  if role=='Admin':
   images(pg);pg.screenshot(path='screenshots/01-admin.png');pg.get_by_placeholder('Search your workspace').fill('Aarav');pg.locator('.fc-result').first.click();pg.get_by_text('Customer 360°').wait_for();pg.get_by_role('switch').first.click();assert pg.get_by_role('switch').first.get_attribute('aria-checked')=='true';pg.get_by_role('tab',name='Offline').click();pg.get_by_text('Last verified connectivity').wait_for();pg.get_by_role('tab',name='Online').click();images(pg);pg.screenshot(path='screenshots/02-customer.png',full_page=True);pg.get_by_role('button',name='Dark mode').click();assert pg.locator('html').get_attribute('data-theme')=='dark';images(pg);pg.screenshot(path='screenshots/03-dark.png');pg.get_by_role('button',name='Light mode').click();pg.evaluate("location.hash='sales'");pg.get_by_text('Advanced EMI estimate').wait_for();pg.get_by_label('Product price (₹)',exact=True).fill('10000');pg.get_by_role('button',name='Calculate estimate').click();pg.get_by_text('Principal ₹10,000',exact=False).wait_for(timeout=4000);print('customer 360, switch preview, dark theme, EMI calculator pass',flush=True)
  if role=='Retailer':
   images(pg);pg.screenshot(path='screenshots/04-retailer-mobile.png',full_page=True); assert pg.evaluate('document.documentElement.scrollWidth<=innerWidth+1');pg.evaluate("location.hash='network'");pg.get_by_text('Access unavailable').wait_for(); print('retailer mobile width and restricted route pass',flush=True)
  ctx.close()
 assert not errors, errors
 print('No uncaught browser errors',flush=True); b.close()
