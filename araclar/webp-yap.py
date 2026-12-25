"""Eser, eskiz ve Caravania jpg'lerinin yanına daha küçük .webp kopyası yapar (kalite 86).
Kopya jpg'den en az %10 küçük değilse yapılmaz. Sayfa üreteci (sayfalari-olustur.mjs) .webp varsa onu kullanır.
Yeni resim eklendikten sonra: python3 araclar/webp-yap.py && node araclar/sayfalari-olustur.mjs"""
import glob, io, os
from PIL import Image

kok = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
os.chdir(kok)
dosyalar = glob.glob("assets/img/eserler/**/*.jpg", recursive=True) + glob.glob("assets/img/eskizler/*.jpg") + glob.glob("assets/img/caravania/*.jpg")
for f in dosyalar:
    w = f[:-4] + ".webp"
    if os.path.exists(w) and os.path.getmtime(w) >= os.path.getmtime(f):
        continue
    b = io.BytesIO()
    Image.open(f).convert("RGB").save(b, "WEBP", quality=86, method=6)
    if len(b.getvalue()) < os.path.getsize(f) * 0.9:
        open(w, "wb").write(b.getvalue())
        print(w)
