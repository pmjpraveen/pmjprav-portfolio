import subprocess,sys,os
from PIL import Image
H=os.path.dirname(os.path.abspath(__file__)); OUT=H+"/out"; os.makedirs(OUT,exist_ok=True)
CH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
names=sys.argv[1:] or [l.split('"')[1] for l in open(H+"/specs.js") if l.startswith("SPECS[")]
for n in names:
    png=f"{OUT}/{n}.raw.png"
    subprocess.run([CH,"--headless=new","--disable-gpu","--hide-scrollbars","--force-device-scale-factor=2","--window-size=1400,2400","--virtual-time-budget=4000",f"--screenshot={png}",f"file://{H}/index.html?n={n}"],capture_output=True,timeout=90)
    im=Image.open(png).convert("RGB"); w,h=im.size
    bg=(243,243,243)
    px=im.load(); last=0
    for y in range(h-1,-1,-1):
        row=[px[x,y] for x in range(0,w,4)]
        if any(abs(p[0]-bg[0])>3 or abs(p[1]-bg[1])>3 or abs(p[2]-bg[2])>3 for p in row): last=y; break
    im.crop((0,0,w,min(h,last+128))).save(f"{OUT}/{n}.png",optimize=True)
    os.remove(png); print(n, im.size, "->", last+128)
