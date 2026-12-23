from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=__import__('os').environ.get('CHROME'),args=['--no-sandbox'])
 for width in [1440,390]:
  t=b.new_page(viewport={'width':width,'height':900});t.set_default_timeout(1800);t.on('dialog',lambda d:(print(d.message),d.dismiss()));t.on('pageerror',lambda e:print(e));t.goto('http://localhost:4080');t.wait_for_load_state('networkidle');t.screenshot(path=f'/tmp/{width}.png')
  def click(a):t.locator('[data-a="'+a+'"]').first.click()
  for i in range(6):click('detail:'+str(i));click('close')
  click('journey');click('reverse');t.goto('http://localhost:4080/#sim');click('preset:1');click('reset');click('create');click('next');t.fill('#dream','Research');click('next');click('next');click('next');click('next');click('style:1');click('manual');t.locator('[data-task]').first.check();t.reload();assert t.locator('[data-task]').first.is_checked();t.locator('[data-task]').first.uncheck();click('export')
  click('swap')
  for j in [4,1,2,3,0]:
   print(j)
   with t.expect_download(timeout=12000) as f:click('out:'+str(j))
   if j==4:f.value.save_as('FutureFrame-Cover.png')
  print(width,'ok')
