from playwright.sync_api import sync_playwright
import sys,os
from PIL import Image
root=sys.argv[1]
os.makedirs(root,exist_ok=True)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROME'),args=['--no-sandbox'])
 for w,h in [(1440,900),(1920,1080),(390,844),(768,1024)]:
  t=b.new_page(viewport=dict(width=w,height=h),reduced_motion='reduce')
  t.on('pageerror',lambda e:print(e))
  t.goto('http://localhost:4080');t.wait_for_load_state('networkidle')
  for name in ['home','board','detail','journey','sim','about','work','export','create']:
   if name=='detail':t.locator('[data-a="detail:0"]').first.click()
   elif name=='create':t.locator('[data-a=create]').first.click()
   elif name!='home':t.goto('http://localhost:4080/#'+name)
   t.evaluate('document.fonts.ready');t.wait_for_timeout(80)
   if t.evaluate('document.documentElement.scrollWidth>innerWidth'):print('overflow',w,name)
   file=f'{root}/{w}-{name}.png';t.screenshot(path=file)
   if name in ['detail','create']:t.keyboard.press('Escape')
   im=Image.open(file);im.thumbnail((300,280));im.save(file+'.jpg')
  t.close()
