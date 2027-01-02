# Paylaşım kartları: bağlantı WhatsApp gibi yerlerde paylaşılınca görünen 1200×630 resimler (assets/img/paylasim/).
# Çalıştırmak için (depo kökünde):  python3 araclar/paylasim-kartlari.py
# Bir eserin görseli değişince yeniden çalıştır, sonra sayfaları üret (node araclar/sayfalari-olustur.mjs).
# ana-sayfa*.jpg ve hakkimda*.jpg bu betikle yapılmaz: sayfaların kendi ekran görüntüleridir.
from pathlib import Path
from PIL import Image

IMG = Path(__file__).resolve().parent.parent / "assets" / "img"
HEDEF = IMG / "paylasim"
EN, BOY = 1200, 630

# Kırpmanın odağı (x, y), 0 ile 1 arası; yazılmayanlar ortadan kırpılır
ODAK = {
    "asheswatch": (0.5, 0.35),
    "deer-in-the-mist": (0.5, 0.8),
    "desert-environment": (0.5, 0.75),
    "dragon-waterfall": (0.5, 0.3),
    "dustwalker": (0.5, 0.7),
    "fallen-guardian": (0.5, 0.15),
    "mikatia-castle": (0.5, 0.75),
    "pluvia-cover-art": (0.5, 0.65),
    "ragamaya-concept-art-workflow": (0.5, 0.8),
    "two-cavalry": (0.5, 0.45),
}
DIGER = {
    "caravania": ("caravania/fragman-kapak.jpg", (0.5, 1)),
    "mikatia": ("mikatia/sahne-1.webp", (0.5, 0.6)),
}
# Galeri kartı: altı eser yan yana (sırayla, soldan sağa)
GALERI = ["two-cavalry", "fallen-guardian", "dragon-waterfall", "pluvia-cover-art", "deer-in-the-mist", "desert-environment"]
GALERI_ODAK = {"two-cavalry": 0.6, "fallen-guardian": 0.6, "dragon-waterfall": 0.75, "pluvia-cover-art": 0.6, "deer-in-the-mist": 0.55, "desert-environment": 0.85}


def kirp(yol, en, boy, odak=(0.5, 0.5)):
    im = Image.open(yol).convert("RGB")
    w = min(im.width, im.height * en / boy)
    h = w * boy / en
    x, y = (im.width - w) * odak[0], (im.height - h) * odak[1]
    return im.resize((en, boy), Image.LANCZOS, box=(x, y, x + w, y + h))


def kaydet(im, ad):
    im.save(HEDEF / f"{ad}.jpg", quality=84, optimize=True, progressive=True)


if __name__ == "__main__":
    HEDEF.mkdir(exist_ok=True)
    for slug, odak in ODAK.items():
        kaydet(kirp(IMG / "eserler" / slug / "kapak.jpg", EN, BOY, odak), slug)
    for ad, (yol, odak) in DIGER.items():
        kaydet(kirp(IMG / yol, EN, BOY, odak), ad)
    galeri = Image.new("RGB", (EN, BOY), "white")
    ara, w, h = 6, 396, 312
    for i, slug in enumerate(GALERI):
        kutu = kirp(IMG / "eserler" / slug / "kapak.jpg", w, h, (GALERI_ODAK[slug], 0.5))
        galeri.paste(kutu, (i % 3 * (w + ara), i // 3 * (h + ara)))
    kaydet(galeri, "konsept-art")
