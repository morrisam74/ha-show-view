import sys, base64, os, json, time
sys.path.insert(0,'.'); import cfg
from playwright.sync_api import sync_playwright
names=sys.argv[2].split(',') if len(sys.argv)>2 else None
outdir=sys.argv[1]; J=(cfg.jobs(names)+cfg.cjobs(names)) if names else (cfg.jobs()+cfg.cjobs()); t0=time.time()
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
  pg=b.new_page(viewport={'width':300,'height':300}); errs=[]; pg.on('pageerror',lambda e: errs.append(str(e)))
  pg.goto('http://localhost:8765/render2.html?sz=256'); pg.wait_for_function('window.ready',timeout=30000)
  for name,anim,n,loop in J:
    url=pg.evaluate("([a,b,c,d])=>renderSheet(a,b,c,d)",[name,anim,n,loop])
    d=os.path.join(outdir,name); os.makedirs(d,exist_ok=True)
    open(os.path.join(d,anim+'.webp'),'wb').write(base64.b64decode(url.split(',',1)[1]))
    print(name,anim,os.path.getsize(os.path.join(d,anim+'.webp')),int(time.time()-t0),flush=True)
  print('ERRS',errs); b.close()
