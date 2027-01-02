// Bütün HTML sayfalarını tek yerden üretir.
// Çalıştırmak için (depo kökünde):  node araclar/sayfalari-olustur.mjs
// Metinleri ya da eser listesini değiştirdikten sonra bu komutu tekrar çalıştır.
// Yeni bir Türkçe yazının İngilizcesi assets/js/dil.js içindeki SOZLUK'e eklenir.

import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ARAC = dirname(fileURLToPath(import.meta.url));
const KOK = join(ARAC, "..");

/* ---------- İçerik ---------- */

const ISIM = "Furkan Taha Bozyiğit";
const ARTSTATION = "https://www.artstation.com/yelyre_art";
// Sitedeki e-posta adresi bu dosyada durmaz; betiği çalıştıran kişi ILETISIM_EPOSTA ortam değişkenine yazar.
// Yazılmamışsa yalnızca deneme sayfaları (test: true) üretilir ve onlarda e-posta bağlantısı olmaz; diğer sayfalar olduğu gibi kalır.
const EPOSTA = process.env.ILETISIM_EPOSTA ? `mailto:${process.env.ILETISIM_EPOSTA}` : "";

// Galerideki sırayla. Her eserin görselleri assets/img/eserler/<slug>/ klasöründedir:
//   kapak.jpg, yakin-1..3.jpg, katman-1.jpg (en arka) ve katman-2..4.webp (öne doğru), eski-1..2.jpg, surec-1..2.jpg (yapım aşamaları), once.jpg
// odak: telefonda dik kırpılan kapağın yatay odağı (%)
// ust: kapağın üst kenarının rengi; telefonda saat ve pil satırı bu renge boyanır
const ESERLER = [
  {
    baslik: "Suncrest Castle",
    slug: "mikatia-castle",
    odak: 54,
    ust: "#727272",
    kategori: "Çevre",
    alt: "Suncrest Castle – vadide bir kale",
    yakin: ["kale yakın plan", "kalenin solundaki ağaçlar", "koyunlar"],
    katman: ["arka plan, sis ve kale", "uzak tepeler", "toprak ve ot dokusu", "ağaçlar, çalılar ve koyunlar"],
    surgu: { once: "once.jpg", sonra: "sonra.jpg", onceAlt: "shader'sız ilk hali", sol: "Shadersız", sag: "Shaderlı" },
  },
  {
    baslik: "Asheswatch",
    slug: "asheswatch",
    odak: 47,
    ust: "#373634",
    kategori: "Çevre",
    alt: "Asheswatch: dumanlı tepede karanlık kale",
    yakin: ["ana kule", "köprü başı ve evler", "atlı yolcu"],
    katman: ["gökyüzü ve dağlar", "kale ve köprü", "sis", "yol ve atlı"],
    surgu: { once: "once.jpg", sonra: "kapak.jpg", onceAlt: "gölgesiz hali", sol: "Gölgesiz", sag: "Gölgeli" },
  },
  {
    baslik: "Two Cavalry",
    slug: "two-cavalry",
    odak: 61,
    ust: "#485162",
    kategori: "Çevre",
    alt: "Two Cavalry: tepedeki kale ve iki atlı",
    yakin: ["kale", "mızraklı süvari", "koşan atlı"],
    katman: ["gökyüzü", "kale ve tepe", "tarla, çit ve koşan atlı", "mızraklı süvari"],
  },
  {
    baslik: "Çöl Gezgini",
    slug: "dustwalker",
    odak: 50,
    ust: "#684a37",
    kategori: "Çevre",
    alt: "Çöl Gezgini: gün batımında tozlu çölde yürüyen dikenli dinozor",
    yakin: ["dinozor", "kayalıklar ve batan güneş", "kuyruk ve toz bulutu"],
    surec: ["zemin, kayalar ve ilk renkler", "ışık, sis ve dinozorun silueti"],
    surgu: { once: "once.jpg", sonra: "kapak.jpg", onceAlt: "ilk aşama", sol: "İlk aşama", sag: "Son hali" },
  },
  {
    baslik: "Deer in The Mist",
    slug: "deer-in-the-mist",
    odak: 48,
    ust: "#1b2729",
    kategori: "Çevre",
    alt: "Deer in the Mist: sisli ormanda dereden su içen geyik ve yavrusu",
    yakin: ["geyik ve yavrusu", "yapraklı dal", "genç ağaç"],
    katman: ["arka plan, orman ve dere", "kıyı ve çimenler", "geyik ve yavrusu", "ön plan bitkileri"],
    yil: "2026",
    eski: [
      ["2024", "Deer in the Mist'in ilk hali"],
      ["2025", "Deer in the Mist'in eski hali"],
    ],
  },
  {
    baslik: "Dragon Waterfall",
    slug: "dragon-waterfall",
    odak: 61,
    ust: "#354343",
    kategori: "Çevre",
    alt: "Dragon Waterfall: şelaleler arasında uçan ejderha",
    yakin: ["ejderha", "yolcular", "sütun ve su"],
    katman: ["şelaleler", "ejderha", "sütunlar ve yolcular", "ışık ve su damlaları"],
  },
  {
    baslik: "Fallen Guardian",
    slug: "fallen-guardian",
    odak: 60,
    ust: "#2e2d2e",
    kategori: "Karakter",
    alt: "Fallen Guardian: ayı postlu kanatlı şövalye",
    yakin: ["ayı", "miğfer ve hale", "haç işlemeli zırh"],
  },
  {
    baslik: "Desert Environment",
    slug: "desert-environment",
    odak: 83,
    ust: "#285b6c",
    kategori: "Çevre",
    alt: "Desert Environment: çölde yüklü bir deve",
    yakin: ["deve", "kaya kemer", "kayalıklar"],
    katman: ["gökyüzü", "kayalıklar ve kum", "öndeki kayalar", "deve"],
  },
  {
    baslik: "Pluvia Cover Art",
    slug: "pluvia-cover-art",
    odak: 57,
    ust: "#07080a",
    kategori: "Kapak ve illüstrasyon",
    alt: "Pluvia Cover Art: mağarada fenerli sarı pelerinli karakter",
  },
  {
    baslik: "Ragamaya Concept Art & Workflow",
    slug: "ragamaya-concept-art-workflow",
    odak: 64,
    ust: "#12120b",
    kategori: "Eskiz ve süreç",
    alt: "Ragamaya Concept Art & Workflow",
    ragamaya: true, // karakter ekranı (assets/js/ragamaya.js)
  },
];

// Galerinin altındaki küçük kartlar: [başlık, dosya, görselin dikey odağı (%), açıklama]
const ESKIZLER = [
  ["Gün batımında şövalye", "sovalye", 12, "Gün batımında kılıcına yaslanan şövalye"],
  ["Kaleye bakan karakter", "kaleye-bakan-karakter", 8, "Kaleye bakan zırhlı karakter"],
  ["Kule", "kule", 10, "Taş kule"],
  ["Kayalıklar", "kayaliklar", 50, "Kayalıklar eskizi"],
  ["Bitkiler eskizi", "bitkiler", 50, "Bitkiler eskizi"],
];
const SEPARATORLER = [["Castles", "castles", 50, "Castles separatörü"]];

const SAYFALAR = [
  ["galeri", "Galeri", "konsept-art/"],
  ["mikatia", "Mikatia", "mikatia/"],
  ["caravania", "Caravania", "caravania/"],
  ["hakkimda", "Bana ulaş", "hakkimda/"],
];

// Renk paletinin renkleri ve maskeleri (araclar/renk-maskeleri.mjs hazırlar)
const RENKLER = JSON.parse(readFileSync(join(ARAC, "renkler.json"), "utf8"));

/* ---------- Yardımcılar ---------- */

const k = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

const OK_SAG =
  '<svg viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M40 128h104M144 56v144l72-72Z"/></svg>';

const buton = (href, yazi) =>
  `<a class="buton" href="${href}" data-suzul="6,1"><span class="buton__yazi">${k(yazi)}</span><span class="buton__ok">${OK_SAG}</span></a>`;

const sayfaBaglantilari = (kok, aktif, sira, sinif) =>
  sira
    .map((id) => SAYFALAR.find((s) => s[0] === id))
    .map(([id, ad, yol]) => `<a class="${sinif}" href="${kok}${yol}index.html"${id === aktif ? ' aria-current="page"' : ""}>${ad}</a>`)
    .join("");

// ana: ana sayfada mıyız (isim orada bağlantı değildir; eser sayfalarında da ana sayfaya götürür)
function menu(kok, aktif, ana) {
  return `<nav class="menu" aria-label="Ana menü">
  ${!ana ? `<a class="menu__logo" href="${kok}index.html">${ISIM}</a>` : `<span class="menu__logo">${ISIM}</span>`}
  <div class="menu__sag">
    ${aktif ? `<a class="menu__baglanti" href="${kok}index.html">Anasayfa</a>` : ""}
    ${sayfaBaglantilari(kok, aktif, ["galeri", "mikatia", "caravania", "hakkimda"], "menu__baglanti")}
    <div class="menu__dil"><button type="button" data-dil="tr" lang="tr">TR</button><span>/</span><button type="button" data-dil="en" lang="en">EN</button></div>
    <button class="ses-dugmesi" type="button" aria-label="Sesi aç"></button>
    <button class="menu__ac" type="button" aria-label="Menü" aria-expanded="false" aria-controls="tam-menu"><span></span><span></span><span></span></button>
  </div>
</nav>
${tamMenu(kok, aktif, ana)}`;
}

// Telefonda üç çizgiye basınca açılan tam ekran menü (bilgisayarda görünmez)
function tamMenu(kok, aktif, ana) {
  return `<div class="tam-menu" id="tam-menu" inert>
  <div class="tam-menu__bulanik"></div>
  <nav class="tam-menu__liste" aria-label="Tam ekran menü">
    <a class="tam-menu__baglanti" href="${kok}index.html"${ana ? ' aria-current="page"' : ""}>Anasayfa</a>
    ${sayfaBaglantilari(kok, aktif, ["galeri", "mikatia", "caravania", "hakkimda"], "tam-menu__baglanti")}
  </nav>
  <div class="tam-menu__alt">
    <div class="menu__dil"><button type="button" data-dil="tr" lang="tr">TR</button><span>/</span><button type="button" data-dil="en" lang="en">EN</button></div>
    <a href="${ARTSTATION}" target="_blank" rel="noopener">ArtStation ↗</a>
  </div>
</div>`;
}

const isiklar = (adet, boyut, parlaklik, ust, alt, tohum) =>
  `<div class="isiklar" data-adet="${adet}" data-renk="#F3E38A" data-boyut="${boyut}" data-parlaklik="${parlaklik}" data-ust="${ust}" data-alt="${alt}" data-tohum="${tohum}"></div>`;

// Dik tutulan telefon: bu koşulda resimlerin yalnızca ekranda görünen kısmı iner (site.css'teki aynı koşulla birlikte değişmeli)
const TELEFON = "(max-width: 809px) and (max-aspect-ratio: 5/7)";

// Kapak resimlerinin telefon kopyaları: 1600×1130'luk asıl resmin içinde boş yerleri kesilmiş parçanın yeri [x, y, en, boy]
const KAPAK_TELEFON = {
  "1-arka.jpg": [400, 0, 800, 1130], // sis de bu resmin içinde
  "3-kiyi.webp": [400, 0, 800, 1130],
  "4-geyik-govde.webp": [517, 595, 486, 343],
  "4a-anne-bas.webp": [838, 552, 224, 287],
  "4b-yavru-bas.webp": [670, 783, 78, 73],
  "4c-anne-goz.webp": [918, 729, 32, 72],
  "5-on-sol.webp": [400, 0, 511, 1130],
  "6-on-sag.webp": [805, 621, 395, 509],
};

function altBilgi(kok, aktif) {
  // Aynı orman sahnesi; fareyle derinlik kazanır, telefonda gizlenir (site.css).
  // "Bana ulaş" sayfasında yoktur: orada kale sahnesi alt bilginin arkasına kadar uzanır.
  const katman = (ad, derinlik, ek = "") =>
    `<div class="alt-bilgi__katman${ek}" data-derinlik="${derinlik}" data-kaydirma="0"><img src="${kok}assets/img/kapak/${ad}" alt="" loading="lazy"></div>`;
  const sahne =
    aktif === "hakkimda"
      ? ""
      : `
  <div class="alt-bilgi__sahne" aria-hidden="true">
    ${katman("1-arka.jpg", 6, " alt-bilgi__katman--arka")}
    <div class="alt-bilgi__karartma"></div>
    ${isiklar(22, 4, 0.9, 5, 75, 11)}
    ${katman("5-on-sol.webp", 16)}
    ${katman("6-on-sag.webp", 16)}
  </div>`;
  return `<footer class="alt-bilgi">${sahne}
  <div class="alt-bilgi__icerik">
    <div class="alt-bilgi__kimlik">
      <p class="alt-bilgi__isim"><a href="${kok}index.html">${ISIM}</a></p>
      <p class="alt-bilgi__unvan">2D Oyun Sanatı ve İllüstrasyon</p>
    </div>
    <div class="alt-bilgi__sutunlar">
      <div class="alt-bilgi__grup">${sayfaBaglantilari(kok, aktif, ["galeri", "mikatia", "caravania", "hakkimda"], "alt-bilgi__baglanti")}</div>
      <div class="alt-bilgi__grup"><a class="alt-bilgi__baglanti" href="${ARTSTATION}" target="_blank" rel="noopener">ArtStation</a>${EPOSTA ? `<a class="alt-bilgi__baglanti" href="${EPOSTA}">E-posta</a>` : ""}</div>
    </div>
    <p class="alt-bilgi__telif">© 2026 ${ISIM}. Tüm hakları saklıdır.</p>
  </div>
</footer>`;
}

// Gövdenin en başında çalışır: açılış perdesini, sayfa geçiş perdesini ve galeriden uçan görseli
// ilk boyamadan önce koyar, böylece arada beyaz/siyah bir titreme olmaz.
const ILK_BETIK = `<script>
(function () {
  // Sayfalar arası hafıza: açılış görüldü mü, geçiş, dil, ses.
  // Site dosyadan (çift tıklayarak) açılınca Firefox her sayfayı ayrı site sayar ve tarayıcı hafızasını paylaştırmaz.
  // O yüzden hafıza orada bir sonraki sayfaya adresin sonunda taşınır, varınca adres temizlenir.
  var dosyadan = location.protocol === "file:", ISARET = "#ftb=", kutu = {};
  var sakla = function (adres) {
    try { history.replaceState({ ftb: kutu }, "", adres || location.href); } catch (e) {}
  };
  if (dosyadan) {
    try {
      if (location.hash.indexOf(ISARET) === 0) {
        kutu = JSON.parse(decodeURIComponent(location.hash.slice(ISARET.length)));
        sakla(location.href.split("#")[0]);
      } else if (history.state && history.state.ftb) kutu = history.state.ftb;
    } catch (e) {}
  }
  var depo = (window.__ftbDepo = {
    // kalici: tarayıcı kapansa da hatırlansın (dil)
    oku: function (ad, kalici) {
      if (ad in kutu) return kutu[ad];
      try { return (kalici ? localStorage : sessionStorage).getItem(ad); } catch (e) { return null; }
    },
    yaz: function (ad, deger, kalici) {
      if (dosyadan) {
        kutu[ad] = deger;
        if (ad !== "ftb-gecis") sakla(); // geçiş yalnızca sonraki sayfaya gider, geri tuşunda yeniden oynamasın
      }
      try { (kalici ? localStorage : sessionStorage).setItem(ad, deger); } catch (e) {}
    },
    sil: function (ad) {
      if (dosyadan) { delete kutu[ad]; sakla(); }
      try { sessionStorage.removeItem(ad); } catch (e) {}
    },
    git: function (adres) {
      location.href = dosyadan ? adres.split("#")[0] + ISARET + encodeURIComponent(JSON.stringify(kutu)) : adres;
    },
  });
  var g = null, a = depo.oku("ftb-acilis-goruldu"), geri = false;
  try {
    g = JSON.parse(depo.oku("ftb-gecis"));
    geri = performance.getEntriesByType("navigation")[0].type === "back_forward";
  } catch (e) {}
  depo.sil("ftb-gecis");
  window.__ftbSiteIcinden = !!g || geri;
  window.__ftbUcanYap = function (u) {
    var d = document.createElement("div"), i = document.createElement("div");
    var yer = function (n, r) { n.style.left = r[0] + "px"; n.style.top = r[1] + "px"; n.style.width = r[2] + "px"; n.style.height = r[3] + "px"; };
    d.id = "ucan-gorsel";
    yer(d, u.kutu);
    yer(i, u.ic);
    i.style.backgroundImage = 'url("' + u.src + '")';
    d.appendChild(i);
    return d;
  };
  var p = document.createElement("div");
  p.id = "gecis-perdesi";
  p.setAttribute("aria-hidden", "true");
  if (!a && document.body.getAttribute("data-sayfa") !== "yok" && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.body.insertAdjacentHTML("afterbegin", '<div class="acilis" id="acilis" aria-hidden="true"><div class="acilis__panel"><div class="acilis__yazi" lang="en">Welcome</div><div class="acilis__bar"><div class="acilis__dolum"></div></div></div></div>');
  } else if (g) {
    p.style.background = g.renk;
    p.style.opacity = "1";
  }
  document.body.appendChild(p);
  var u = g && g.ucus ? document.body.appendChild(window.__ftbUcanYap(g.ucus)) : null;
  if (!g) return;
  // Geliş: sayfa hazır olur olmaz perde kalkar. Resimler beklenmez; kart görseli perde kalkarken yerine uçar.
  var html = document.documentElement, geldi = false;
  if (u) html.classList.add("ucuyor"); // büyük görsel, kopya yerine varana kadar gizli
  var gel = function () {
    if (geldi) return;
    geldi = true;
    var ana = u && document.getElementById("ana-gorsel");
    var ac = p.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, easing: "ease-out" });
    p.style.opacity = "0";
    ac.onfinish = function () { p.style.pointerEvents = ""; };
    if (u && ana) uc(u, g.ucus, ana);
    else if (u) { u.remove(); html.classList.remove("ucuyor"); }
  };
  // Hedefin yeri her karede yeniden okunur: sayfa o sırada oynasa da kopya doğru yere varır
  var uc = function (u, b, ana) {
    var ic = u.firstElementChild, img = ana.querySelector("img"), t0 = 0, SURE = 420;
    var kose = parseFloat(getComputedStyle(ana).borderTopLeftRadius) || 0;
    if (img) ic.style.backgroundPosition = getComputedStyle(img).objectPosition;
    var yaz = function (n, r) { n.style.left = r[0] + "px"; n.style.top = r[1] + "px"; n.style.width = r[2] + "px"; n.style.height = r[3] + "px"; };
    var kare = function (t) {
      if (!u.isConnected) return;
      t0 = t0 || t;
      var x = Math.min(1, (t - t0) / SURE), e = 1 - Math.pow(1 - x, 3), h = ana.getBoundingClientRect();
      var ara = function (a, z) { return a.map(function (n, i) { return n + (z[i] - n) * e; }); };
      yaz(u, ara(b.kutu, [h.left, h.top, h.width, h.height]));
      yaz(ic, ara(b.ic, [0, 0, h.width, h.height]));
      u.style.borderRadius = 10 + (kose - 10) * e + "px";
      if (x < 1) return requestAnimationFrame(kare);
      html.classList.remove("ucuyor");
      // Büyük resim daha inmediyse kart görseli onun yerinde arka plan olarak bekler; başlık ve düğmeler kopyanın altında kalmaz
      if (img && !img.complete) {
        ana.style.background = ic.style.backgroundImage + " " + ic.style.backgroundPosition + " / cover no-repeat";
        img.addEventListener("load", function () { setTimeout(function () { ana.style.background = ""; }, 600); }, { once: true });
      }
      u.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140, fill: "forwards" }).onfinish = function () { u.remove(); };
    };
    requestAnimationFrame(kare);
  };
  document.addEventListener("DOMContentLoaded", gel);
  // İnternet yavaşsa betikleri de bekleme (İngilizce çeviri ve Caravania sahneleri betikle gelir, onlar bekler)
  if (depo.oku("ftb-dil", true) !== "en" && document.body.dataset.sayfa !== "caravania")
    setTimeout(function () { if (document.querySelector("main")) gel(); }, 400);
})();
</script>`;

// Tarayıcı stil ve betikleri 10 dakika saklar. Adrese dosyanın içeriğinden çıkan bir numara eklenir ki yeni sayfa eski stille açılmasın.
// Bu yüzden assets/css ya da assets/js değişince bu dosya yeniden çalıştırılmalı.
const surumlu = (yol) => `${yol}?v=${createHash("sha256").update(readFileSync(join(KOK, yol))).digest("hex").slice(0, 8)}`;

/* İngilizce sayfalar (en/ klasörü): aynı sayfa, yazılar dil.js'teki SOZLUK ile önceden çevrilmiş halde. Google İngilizce halini de görür.
   Sayfa açıldıktan sonra gelen yazıları (oyun sahneleri, pencereler) yine dil.js çevirir. */
const SOZLUK = (() => {
  const kaynak = readFileSync(join(KOK, "assets/js/dil.js"), "utf8");
  const bas = kaynak.indexOf("const SOZLUK = {"),
    son = kaynak.indexOf("\n  };", bas);
  return Function(`"use strict"; return ${kaynak.slice(bas + "const SOZLUK = ".length, son + 4)}`)();
})();
const nz = (t) => t.replace(/[’‘]/g, "'");
const SOZLUK_N = Object.fromEntries(Object.entries(SOZLUK).map(([a, b]) => [nz(a), b]));
const HTML_COZ = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'" };
const coz = (t) => t.replace(/&(amp|lt|gt|quot|#39);/g, (m) => HTML_COZ[m]);
function ingilizcesi(metin) {
  const t = coz(metin.trim());
  if (!t) return null;
  let hedef = SOZLUK_N[nz(t)] || null;
  if (!hedef && t.indexOf(" · ") > 0)
    hedef = t
      .split(" · ")
      .map((x) => SOZLUK_N[nz(x)] || x)
      .join(" · ");
  if (!hedef || hedef === t) return null;
  return metin.replace(metin.trim(), () => k(hedef));
}
function ingilizceYap(html, kok) {
  // betik, stil ve data-dil-yok kutuları olduğu gibi kalır
  const sakla = [];
  html = html.replace(/<(script|style|textarea)\b[\s\S]*?<\/\1>|<div data-dil-yok>[\s\S]*?<\/div>/g, (m) => `\u0000${sakla.push(m) - 1}\u0000`);
  html = html.replace(/>([^<>]+)</g, (m, yazi) => ">" + (ingilizcesi(yazi) || yazi) + "<");
  html = html.replace(/(<meta (?:name="description"|property="og:(?:title|description)") content=")([^"]*)"/g, (m, on, yazi) => on + (ingilizcesi(yazi) || yazi) + '"');
  html = html.replace(/\u0000(\d+)\u0000/g, (m, i) => sakla[i]);
  // site içi bağlantılar İngilizce sayfalara gider (stil, betik ve resimler kökte kalır)
  const kokRe = kok.replace(/\./g, "\\.");
  html = html.replace(new RegExp(`href="${kokRe}((?:[a-z0-9-]+/)*index\\.html)`, "g"), `href="${kok}en/$1`);
  return html.replace('<html lang="tr">', '<html lang="en">');
}

const SITE_HARITASI = []; // sitemap.xml: arama motorları için her sayfanın iki dildeki adresi
process.on("beforeExit", () => {
  if (!SITE_HARITASI.length) return;
  const A = "https://furkanbozyigit.github.io/";
  const satirlar = SITE_HARITASI.splice(0).map(
    (y) => `  <url><loc>${A}${y}</loc><xhtml:link rel="alternate" hreflang="tr" href="${A}${y}"/><xhtml:link rel="alternate" hreflang="en" href="${A}en/${y}"/></url>
  <url><loc>${A}en/${y}</loc><xhtml:link rel="alternate" hreflang="tr" href="${A}${y}"/><xhtml:link rel="alternate" hreflang="en" href="${A}en/${y}"/></url>`
  );
  writeFileSync(join(KOK, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${satirlar.join("\n")}
</urlset>
`);
  writeFileSync(join(KOK, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${A}sitemap.xml\n`);
});

function sayfa(ayar) {
  if (!EPOSTA && !ayar.test) return;
  const yolBas = ayar.yol ? ayar.yol.replace(/\/?$/, "/") : "";
  if (!ayar.test) SITE_HARITASI.push(yolBas); // test: deneme sayfası, arama motorlarına kapalı
  const derin = ayar.yol.split("/").filter(Boolean).length;
  const ADRES = "https://furkanbozyigit.github.io/";
  const diller = `<link rel="alternate" hreflang="tr" href="${ADRES}${yolBas}">
<link rel="alternate" hreflang="en" href="${ADRES}en/${yolBas}">
<link rel="alternate" hreflang="x-default" href="${ADRES}${yolBas}">`;
  sayfaYaz({ ...ayar, kok: "../".repeat(derin), dil: "tr", diller, karsi: "../".repeat(derin) + "en/" + yolBas + "index.html" });
  sayfaYaz({ ...ayar, kok: "../".repeat(derin + 1), dil: "en", diller, karsi: "../".repeat(derin + 1) + yolBas + "index.html" });
}

// WhatsApp, Instagram mesajı gibi yerlerde bağlantıyla birlikte görünen resim (araclar/paylasim-kartlari.py hazırlar).
// Ana sayfa ve Bana ulaş resimlerinde yazı olduğu için İngilizcesi ayrı dosyadır (-en). Kartı olmayan sayfa ana sayfanınkini kullanır.
function paylasimKarti(yol, dil) {
  const ad = yol.split("/").filter(Boolean).pop() || "ana-sayfa";
  const adaylar = [...(dil === "en" ? [`${ad}-en`] : []), ad, "ana-sayfa"].map((a) => `assets/img/paylasim/${a}.jpg`);
  return adaylar.find((a) => existsSync(join(KOK, a)));
}

function sayfaYaz({ yol, test, baslik, aciklama, id, aktif, betikler = [], ust, govde, kok, dil, diller, karsi, dosyaAdi, altBilgiYok }) {
  const js = ["dil", "site", ...betikler].map((ad) => `<script src="${kok}${surumlu(`assets/js/${ad}.js`)}" defer></script>`).join("\n");
  const html = `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<script>/* Dokunmatik tablet (iPad) dik tutulunca site 800px genişliğinde, yani telefon düzeninde açılır; yatayda masaüstü düzeni */
(function () {
  var m = document.querySelector('meta[name="viewport"]'), son = "";
  var ayarla = function () {
    var kisa = Math.min(screen.width, screen.height), dik = matchMedia("(orientation: portrait)").matches;
    var icerik = navigator.maxTouchPoints > 0 && kisa >= 700 && kisa <= 1100 && dik ? "width=800, viewport-fit=cover" : "width=device-width, initial-scale=1, viewport-fit=cover";
    if (icerik !== son) m.setAttribute("content", (son = icerik));
  };
  ayarla();
  addEventListener("orientationchange", function () { setTimeout(ayarla, 60); });
  matchMedia("(orientation: portrait)").addEventListener("change", ayarla);
})();</script>
<title>${k(baslik)}</title>
<meta name="description" content="${k(aciklama)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Furkan Taha Bozyiğit">
<meta property="og:title" content="${k(baslik)}">
<meta property="og:description" content="${k(aciklama)}">
<meta property="og:url" content="https://furkanbozyigit.github.io/${dil === "en" ? "en/" : ""}${yol ? yol.replace(/\/?$/, "/") : ""}">
<link rel="canonical" href="https://furkanbozyigit.github.io/${dil === "en" ? "en/" : ""}${yol ? yol.replace(/\/?$/, "/") : ""}">
${diller}
<link rel="icon" type="image/png" sizes="32x32" href="${kok}assets/img/ikon/ikon-32.png">
<link rel="icon" type="image/png" sizes="512x512" href="${kok}assets/img/ikon/ikon-512.png">
<link rel="apple-touch-icon" href="${kok}assets/img/ikon/ikon-180.png">
<meta property="og:image" content="https://furkanbozyigit.github.io/${paylasimKarti(yol, dil)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
${test ? '<meta name="robots" content="noindex">\n' : ""}${ust ? `<meta name="theme-color" media="(max-width: 809px)" content="${ust}">\n` : ""}<meta name="theme-color" content="${id === "hakkimda" ? "#000000" : "#ffffff"}">
<link rel="stylesheet" href="${kok}${surumlu("assets/css/site.css")}">
${js}
</head>
<body data-sayfa="${id}" data-kok="${kok}" data-karsi="${karsi}"${ust ? ` style="--ust:${ust}"` : ""}>
${ILK_BETIK}
${menu(kok, aktif, id === "ana")}
<main>
${govde(kok).trim()}
</main>
${altBilgiYok ? "" : altBilgi(kok, aktif)}
</body>
</html>
`;
  const dosya = dosyaAdi ? join(KOK, dosyaAdi) : join(KOK, dil === "en" ? "en" : "", yol, "index.html");
  mkdirSync(dirname(dosya), { recursive: true });
  writeFileSync(dosya, webpla(dil === "en" ? ingilizceYap(html, kok) : html));
  console.log("yazıldı:", dosyaAdi || join(dil === "en" ? "en" : "", yol, "index.html"));
}

// Telefonu eğince katmanların kaymasını başlatan düğme (yalnızca telefonda görünür)
const DERINLIK_DUGMESI =
  '<button class="kapak__derinlik" type="button" hidden><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="4.5" width="8" height="15" rx="1.8" transform="rotate(14 12 12)"/><path d="M4 9v6M20 9v6"/></svg><span>Derinlik için dokun</span></button>';

/* ---------- Ana sayfa ---------- */

// Ana sayfa kapağı: katmanlı orman, geyikler, ateş böcekleri. 404 sayfası da aynısını kullanır.
function kapak(kok, { ust, baslik, ipucu, geyik = true }) {
  const resim = (ad, ek = "") => {
    const [x, y, en, boy] = KAPAK_TELEFON[ad];
    return `<picture><source media="${TELEFON}" srcset="${kok}assets/img/kapak/${ad.replace(".", "-telefon.")}"><img class="katman__resim${ek}" style="--kx:${x};--ky:${y};--kg:${en};--kb:${boy}" src="${kok}assets/img/kapak/${ad}" alt="" decoding="async"></picture>`;
  };
  return `<header class="kapak" id="ana-sayfa">
  <div class="katman" data-derinlik="24">${resim("1-arka.jpg")}</div>
  <div class="katman kapak__sis"></div>
  <div class="katman" data-derinlik="60">${resim("3-kiyi.webp")}</div>
  <div class="katman" data-derinlik="44">${isiklar(26, 4.5, 1, 8, 62, 3)}</div>
  <div class="katman kapak__yazi-katmani" data-derinlik="44" data-solma>
    <div class="kapak__yazi">
      <p class="kapak__ust-satir">${ust}</p>
      <h1 class="y-kapak kapak__baslik">${baslik}</h1>
    </div>
  </div>
  <div class="katman" data-derinlik="120">${resim("5-on-sol.webp", " kapak__on-sol")}</div>
  <div class="katman" data-derinlik="130">${resim("6-on-sag.webp")}</div>
  ${geyik ? `<div class="katman" data-derinlik="80">
    ${resim("4-geyik-govde.webp")}
    <div class="geyik-kafa geyik-kafa--anne" data-pivot="0.5334,0.5778">${resim("4a-anne-bas.webp")}${resim("4c-anne-goz.webp", " anne-goz")}</div>
    <div class="geyik-kafa geyik-kafa--yavru" data-pivot="0.4254,0.7398">${resim("4b-yavru-bas.webp")}</div>
  </div>` : ""}
  ${DERINLIK_DUGMESI}
  <div class="kapak__ipucu" aria-hidden="true">${ipucu}<span class="ipucu-cizgi"></span></div>
</header>`;
}

sayfa({
  yol: "",
  id: "ana",
  ust: "#213033",
  aktif: "",
  baslik: `${ISIM} · 2D Game Art & Illustration`,
  aciklama: `2D oyun sanatçısı ve konsept artist ${ISIM}’in portfolyosu: ortamlar, karakterler ve geliştirilen oyunlar Mikatia ile Caravania.`,
  govde: (kok) => `${kapak(kok, {
    ust: "2D Oyun Çizimi &amp; İllüstrasyonlar",
    baslik: `<a href="${kok}konsept-art/index.html" data-gecis="portfolio"><span class="baslik-ust">Port</span><span class="baslik-alt">folyo</span></a>`,
    ipucu: '<span class="yalniz-genis">Aşağı kaydır</span><span class="yalniz-telefon">Dokun veya aşağı kaydır</span>',
  })}

<section class="sanatci" id="hakkimda-bolum" aria-labelledby="sanatci-baslik">
  <div class="sanatci__cizgi" aria-hidden="true"></div>
  <div class="kap">
    <div class="sanatci__metin">
      <h2 class="y-bolum" id="sanatci-baslik" data-yazi="harf">Ben Furkan.</h2>
      <p class="y-govde" data-yazi="satir">2D oyun sanatçısı ve konsept artistim. Grafik tasarım okurken oyunlara çizmeye başladım. Şu an iki bağımsız oyunun görsel dünyasını kuruyorum: elle boyanan bir macera olan Mikatia ve piksel bir ticaret oyunu olan Caravania.</p>
      ${buton(`${kok}hakkimda/index.html`, "Bana ulaş")}
    </div>
    <img class="sanatci__portre" src="${kok}assets/img/ana/portre.png" srcset="${kok}assets/img/ana/portre-720.png 720w, ${kok}assets/img/ana/portre.png 1348w" sizes="(max-width: 809px) 200px, 1348px" width="480" height="480" alt="${ISIM} otoportresi" data-suzul="14,1.2">
  </div>
</section>`,
});

/* ---------- 404: yanlış adres ---------- */

// GitHub Pages olmayan her adreste kökteki 404.html'i gösterir; adres derinliği bilinmediği için yollar kökten (/) başlar.
// Kapak ana sayfanınkiyle aynı ama geyiksiz; 404'e basınca PORTFOLYO gibi büyüyüp, aşağı kaydırınca beyaz perdeyle ana sayfaya geçer,
// ana sayfa her seferinde "Welcome" açılışıyla gelir. Ses açıkken cırcır böcekleri de öter (site.js).
if (EPOSTA)
  sayfaYaz({
    dosyaAdi: "404.html",
    altBilgiYok: true, // aşağısı yok: kaydırınca ana sayfaya geçilir (site.js)
    yol: "",
    test: true,
    id: "yok",
    ust: "#213033",
    aktif: "",
    baslik: `Sayfa bulunamadı · ${ISIM}`,
    aciklama: "Bu adreste bir sayfa yok.",
    kok: "/",
    dil: "tr",
    diller: "",
    karsi: "/en/index.html",
    govde: (kok) =>
      kapak(kok, {
        ust: "Kayboldun. Bu yol ormanda bir yere çıkmıyor.",
        geyik: false,
        baslik: `<a href="${kok}" data-gecis="portfolio" aria-label="Ana sayfaya dön"><span class="baslik-ust">404</span></a>`,
        ipucu: '<span class="yalniz-genis">Aşağı kaydır</span><span class="yalniz-telefon">Dokun veya aşağı kaydır</span>',
      }),
  });

/* ---------- Galeri ---------- */

const gorselYolu = (kok, e, ad) => `${kok}assets/img/eserler/${e.slug}/${ad}`;

// Küçük kopyalar (ad-900.jpg, ad-1600.jpg): kartlarda telefon dev resmi çözüp kaydırırken takılmasın diye
// srcset ile verilir. Kopya yoksa (resim zaten küçükse) yalnızca asıl dosya kullanılır.
const srcset = (klasor, ad, url) => {
  const taban = ad.replace(/\.jpg$/, "");
  const parca = [900, 1600].filter((w) => existsSync(join(KOK, klasor, `${taban}-${w}.jpg`))).map((w) => `${url.replace(/[^/]+$/, "")}${taban}-${w}.jpg ${w}w`);
  if (!parca.length) return "";
  return ` srcset="${parca.join(", ")}, ${url} 2560w" sizes="(max-width: 809px) 50vw, 560px" decoding="async"`;
};


const kart = (kok, e) => `<a class="kart" href="${kok}konsept-art/${e.slug}/index.html" data-gecis="kart">
      <div class="kart__gorsel"><img src="${gorselYolu(kok, e, "kapak.jpg")}"${srcset(`assets/img/eserler/${e.slug}`, "kapak.jpg", gorselYolu(kok, e, "kapak.jpg"))} alt="${k(e.alt)}" loading="lazy"></div>
      <div class="kart__bilgi"><h2 class="y-kart" data-yazi="solma">${k(e.baslik)}</h2><span class="y-etiket">${k(e.kategori)}</span></div>
    </a>`;

const eskiz = (kok, [baslik, dosya, odak, alt]) => `<figure class="eskiz">
        <button class="eskiz__kutu" type="button" data-baslik="${k(baslik)}" aria-label="${k(baslik)} (büyüt)"><img src="${kok}assets/img/eskizler/${dosya}.jpg"${srcset("assets/img/eskizler", `${dosya}.jpg`, `${kok}assets/img/eskizler/${dosya}.jpg`)} alt="${k(alt)}" style="object-position:50% ${odak}%" loading="lazy"></button>
        <figcaption>${k(baslik)}</figcaption>
      </figure>`;

sayfa({
  yol: "konsept-art",
  id: "galeri",
  aktif: "galeri",
  betikler: ["buyut", "galeri"],
  baslik: `Galeri · ${ISIM}`,
  aciklama: "Oyunlar, kapaklar ve kişisel projeler için çizilmiş ortamlar, karakterler ve süreç çalışmaları.",
  govde: (kok) => `<section class="galeri-basi">
  <div class="kap yukari-gel">
    <h1 class="y-bolum" data-yazi="harf">İllüstrasyonlar</h1>
    <p class="y-giris">Oyunlar, kapaklar ve kişisel projeler için çizdiğim ortamlar, karakterler ve süreç çalışmaları.</p>
  </div>
</section>
<section class="galeri" aria-label="Eserler">
  <div class="kap">
    <div class="duzen" role="group" aria-label="Görünüm">
      <button type="button" class="duzen__dugme" data-duzen="ikili" aria-label="İkili ızgara" aria-pressed="true"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="8" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5"/></svg></button>
      <button type="button" class="duzen__dugme" data-duzen="tekli" aria-label="Tekli düzen" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="8" rx="1.5"/><rect x="3" y="13" width="18" height="8" rx="1.5"/></svg></button>
    </div>
    <div class="kart-izgara" data-duzen="ikili">
    ${ESERLER.map((e) => kart(kok, e)).join("\n    ")}
    </div>
  </div>
</section>
<section class="galeri eskizler">
  <div class="kap">
    <h2 class="y-bolum" data-yazi="harf">Diğer Konseptlerim ve Eskizlerim</h2>
    <div>
      <div class="eskiz-izgara">
      ${ESKIZLER.map((s) => eskiz(kok, s)).join("\n      ")}
      </div>
      <h3>Separatörler</h3>
      <div class="eskiz-izgara">
      ${SEPARATORLER.map((s) => eskiz(kok, s)).join("\n      ")}
      </div>
    </div>
  </div>
</section>`,
});

/* Eser, eskiz ve Caravania jpg'lerinin daha küçük .webp kopyası varsa (araclar/webp-yap.py) sayfa onu kullanır */
function webpla(html) {
  return html.replace(/((?:\.\.\/)*)(assets\/img\/(?:eserler|eskizler|caravania)\/[^"' ,)]+?)\.jpg/g, (tum, on, yol) =>
    existsSync(join(KOK, yol + ".webp")) ? on + yol + ".webp" : tum
  );
}

/* ---------- Eser sayfaları ---------- */

function eserSayfasi(kok, e) {
  const g = (ad) => gorselYolu(kok, e, ad);
  const alt = (yazi) => k(`${e.baslik}: ${yazi}`);
  const uzanti = (i) => (i === 0 ? "jpg" : "webp");
  const bolumler = [];

  // Telefonda başlık kapağın üstünde dev yazıyla durur; --harf (en uzun kelime) ekrana sığacak boyu belirler
  const enUzun = Math.max(...e.baslik.split(" ").map((s) => s.length));
  bolumler.push(`<div class="eser__baslik" style="--harf:${enUzun}">
      <p class="eser__kunye"><span>${e.kategori}</span>${e.yil ? `<span>${e.yil}</span>` : ""}</p>
      <h1 class="y-bolum" data-yazi="harf">${k(e.baslik)}</h1>
    </div>`);

  const katmanlar = e.katman
    ? `
      <div class="katmanlar" id="katmanlar">
        ${e.katman.map((ad, i) => `<div class="katman-panel" data-ad="${k(ad[0].toLocaleUpperCase("tr") + ad.slice(1))}"><img data-src="${g(`katman-${i + 1}.${uzanti(i)}`)}" alt="${alt(ad)}" draggable="false"></div>`).join("\n        ")}
        <p class="katmanlar__ipucu">Tıkla ve önizle</p>
      </div>`
    : "";
  bolumler.push(`<div class="ana-gorsel" id="ana-gorsel" style="--odak:${e.odak}%;--eser-ust:${e.ust}">
      <picture><source media="${TELEFON}" srcset="${g("kapak-telefon.jpg")}"><img src="${g("kapak.jpg")}" data-tam="${g("kapak.jpg")}" alt="${k(e.alt)}" draggable="false"></picture>${e.yil ? `<span class="yil">${e.yil}</span>` : ""}${katmanlar}
      <div class="eser__ipucu" aria-hidden="true"><span>Dokun veya aşağı kaydır</span><span class="ipucu-cizgi"></span></div>
      <div class="palet" id="palet" data-renkler="${k(JSON.stringify(RENKLER[e.slug]))}"></div>
    </div>`);

  if (e.ragamaya) bolumler.push(`<div id="ragamaya-ekrani"></div>`);

  if (e.yakin)
    bolumler.push(`<div class="yakinlar">
      ${e.yakin.map((ad, i) => `<div class="yakin"><div><img src="${g(`yakin-${i + 1}.jpg`)}" alt="${alt(ad)}" loading="lazy"></div></div>`).join("\n      ")}
    </div>`);

  bolumler.push(`<div class="program"><img src="${kok}assets/img/ortak/procreate.png" width="64" height="64" alt="Procreate ile çizildi" title="Procreate"></div>`);

  if (e.eski)
    bolumler.push(`<div class="eskiler">
      <p class="y-etiket">Bu çalışma, daha önce çizdiğim bir görselin yeniden çizimi. Eski hali:</p>
      ${e.eski.map(([yil, a], i) => `<div class="eski"><div><img src="${g(`eski-${i + 1}.jpg`)}" alt="${k(a)}" loading="lazy"><span class="yil">${yil}</span></div></div>`).join("\n      ")}
    </div>`);

  if (e.surec)
    bolumler.push(`<div class="eskiler eskiler--yan">
      <p class="y-etiket">Yapım aşamaları</p>
      ${e.surec.map((a, i) => `<div class="eski"><div><img src="${g(`surec-${i + 1}.jpg`)}" alt="${alt(a)}" loading="lazy"><span class="yil">${i + 1}. aşama</span></div></div>`).join("\n      ")}
    </div>`);

  if (e.surgu)
    bolumler.push(`<div class="surgu">
      <img src="${g(e.surgu.sonra)}" alt="${k(e.alt)}" draggable="false" loading="lazy">
      <img class="surgu__once" src="${g(e.surgu.once)}" alt="${alt(e.surgu.onceAlt)}" draggable="false" loading="lazy">
      <span class="surgu__cizgi"></span><span class="surgu__tutamac" aria-hidden="true">↔</span>
      <span class="surgu__etiket">${e.surgu.sol}</span><span class="surgu__etiket surgu__etiket--sag">${e.surgu.sag}</span>
    </div>`);

  bolumler.push(`<div class="bosluk"></div>`);
  bolumler.push(`<a class="iletisim-kutusu" href="${kok}hakkimda/index.html" data-suzul="6,1">
      <span>Bir projen mi var?</span>
      <strong>BANA ULAŞ</strong>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/></svg>
    </a>`);
  bolumler.push(`<div class="diger diger__cizgi"></div>`);
  bolumler.push(`<p class="diger y-etiket">Diğer işler</p>`);
  bolumler.push(`<div class="kapi" id="kapi">
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true"><circle cx="32" cy="32" r="26" stroke="rgba(0,0,0,0.18)" stroke-width="1.5"/><circle class="kapi__dolum" cx="32" cy="32" r="26" stroke="#111" stroke-width="2" stroke-linecap="round" stroke-dasharray="163.363" stroke-dashoffset="163.363" transform="rotate(-90 32 32)"/><path class="kapi__ok" d="M32 24v15m-6-6 6 6 6-6" stroke="#111" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <span>Daha fazlası için aşağı kaydır</span>
    </div>`);
  bolumler.push(`<div class="diger diger__liste kart-izgara" data-duzen="ikili">
    ${ESERLER.map((x) => kart(kok, x)).join("\n    ")}
    </div>`);

  return `<a class="geri-ok" href="${kok}konsept-art/index.html" aria-label="Galeriye dön"><span class="geri-ok__ok">←</span><svg width="26" height="12" viewBox="0 0 26 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M25 6H1.5M6.5 1 1.5 6l5 5"/></svg><span class="geri-ok__yazi">Galeri</span></a>
<article class="eser">
  <div class="kap">
    ${bolumler.join("\n    ")}
  </div>
</article>`;
}

for (const e of ESERLER)
  sayfa({
    yol: `konsept-art/${e.slug}`,
    id: "eser",
    ust: e.ust,
    aktif: "",
    betikler: ["buyut", "eser", ...(e.ragamaya ? ["arayuz", "ragamaya-telefon", "ragamaya"] : [])],
    baslik: `${e.baslik} · ${ISIM}`,
    aciklama: e.alt,
    govde: (kok) => eserSayfasi(kok, e),
  });

/* ---------- Mikatia ---------- */

// Asıl adres şimdilik boş sayfa; yeni sayfa onaylanana kadar /test1-mikatia/ adresinde denenir (aşağıda).
sayfa({
  yol: "mikatia",
  id: "mikatia",
  aktif: "mikatia",
  baslik: `Mikatia · ${ISIM}`,
  aciklama: "Mikatia: elle çizilmiş bir 2D aksiyon macera oyunu.",
  govde: () => `<section class="bos-sayfa"><h1 class="gizli">Mikatia</h1></section>`,
});

// [ad, açıklama, klip]: kareler assets/img/mikatia/paladin-<klip>.webp, hızları assets/js/mikatia.js içinde
const HAREKETLER = [
  ["Koşu", "Ormanda ve zindanda yol alır.", "kos"],
  ["Zıplama", "Kayaların ve boşlukların üzerinden geçer.", "zipla"],
  ["Balta vuruşu", "Yakındaki düşmana ağır bir darbe.", "vur"],
  ["Balta fırlatma", "Balta düşmanların arasından geçer, en arkadakine saplanır.", "firlat"],
  ["Kalkan vuruşu", "Baltası elinde değilken kalkanıyla vurur.", "kalkan"],
];
const ILK_HAREKET = 2;

// Sırayla sahne-1..4.webp; telefonda büyük karede dik kırpılmış sahne-1..4-tel.webp
const MIKATIA_SAHNELER = [
  "Zindan kapısına koşan Paladin",
  "Ormanda zıplayan Paladin",
  "Zindanın içinde Paladin",
  "Işık huzmelerinin altında Paladin",
];

// [ad, dosya, en, boy]
const CIZIMLER = {
  Orman: [
    ["Zindan kapısı", "kapi", 560, 242],
    ["Yaşlı ağaç", "agac", 401, 560],
    ["Orman ağacı", "agac2", 432, 560],
    ["Yosunlu kaya", "kaya", 495, 447],
    ["Taşlar", "taslar", 424, 178],
    ["Orman çiçeği", "cicek", 560, 549],
    ["Yapraklı dal", "dal", 560, 486],
    ["Çimen", "cim", 409, 155],
  ],
  Zindan: [
    ["Zindan duvarı", "duvar2", 560, 356],
    ["Tuğla kemer", "kemer2", 293, 560],
    ["Taş sütun", "sutun", 111, 580],
    ["Yıkık tuğlalar", "tugla", 405, 121],
  ],
};

// Kapaktaki ormanın katmanları, arkadan öne (kapak-pc-1..8.webp); sayı büyüdükçe katman daha çok kayar. Sonuncusu ışık huzmeleri.
const KAPAK_DERINLIK = [12, 26, 42, 58, 78, 98, 140, 70];

function mikatia(kok) {
  const R = `${kok}assets/img/mikatia/`;
  const resim = (pc, tel, { alt = "", sinif = "", gec = true } = {}) =>
    `<picture${sinif && ` class="${sinif}"`}><source media="(max-width: 809px)" srcset="${R}${tel}.webp"><img src="${R}${pc}.webp" alt="${k(alt)}" decoding="async"${gec ? ' loading="lazy"' : ""}></picture>`;
  const katman = (derinlik, ad) =>
    `<div class="katman" data-derinlik="${derinlik}"><div class="mk-kutu"><div class="mk-tuval">${resim(`kapak-pc-${ad}`, `kapak-tel-${ad}`, { gec: false })}</div></div></div>`;
  const zemin = (ad, ek = "") => `<div class="mk-kutu" aria-hidden="true"><div class="mk-tuval">${resim(ad, `${ad}-tel`)}${ek}</div></div>
    <div class="mk-perde"></div>`;
  const ok = (yon, ad, yol) =>
    `<button class="mk-ok mk-ok--${yon}" type="button" aria-label="${ad}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${yol}"/></svg></button>`;
  return `<div class="mk-koyu" data-sahneler>
  <header class="mk-sahne mk-kapak">
    ${KAPAK_DERINLIK.map((d, i) => katman(d, i + 1)).join("\n    ")}
    <div class="katman" data-derinlik="88"><div class="isiklar" data-adet="22" data-renk="#F1EDC0" data-boyut="4" data-parlaklik="0.9" data-ust="20" data-alt="76" data-tohum="5"></div></div>
    <div class="mk-perde"></div>
    <div class="mk-kapak__alt"><div class="kap">
      <h1 class="mk-kapak__baslik" lang="en">Mikatia</h1>
      <div>
        <p class="mk-kapak__tanitim">Bir Paladin, bir balta ve ormanın altında bekleyen zindanlar.</p>
        <dl class="mk-kunye">
          <div><dt>Tür</dt><dd>2D aksiyon RPG</dd></div>
          <div><dt>Görsel dünya</dt><dd>Elle çizilmiş</dd></div>
          <div><dt>Durum</dt><dd>Erken geliştirme</dd></div>
        </dl>
      </div>
    </div></div>
    ${DERINLIK_DUGMESI}
  </header>
  <section class="mk-sahne mk-hikaye" aria-labelledby="mk-hikaye-baslik">
    ${zemin("hikaye")}
    <div class="kap">
      <h2 class="y-bolum" id="mk-hikaye-baslik" data-yazi="harf">Elle çizilmiş bir Orta Çağ masalı</h2>
      <p class="y-govde" data-yazi="satir">Paladin ormanda ilerler, taş kapıların ardındaki zindanlara iner. Her ağaç, taş ve kapı tek tek elle çizildi.</p>
    </div>
  </section>
  <section class="mk-sahne mk-kahraman" aria-labelledby="mk-kahraman-baslik">
    ${zemin("kahraman", `<div class="mk-paladin" data-yol="${R}"></div>`)}
    <div class="kap">
      <div class="mk-kahraman__giris">
        <h2 class="y-bolum" id="mk-kahraman-baslik">Paladin</h2>
        <p class="y-govde">Oyunun kahramanı. Baltasıyla vurur, fırlatır; baltası elinde değilken kalkanıyla dövüşür.</p>
      </div>
      <ul class="mk-hareketler">
        ${HAREKETLER.map(([ad, yazi, klip], i) => `<li><button type="button" data-klip="${klip}" aria-pressed="${i === ILK_HAREKET}">${ad}</button><p class="y-govde">${yazi}</p></li>`).join("\n        ")}
      </ul>
      ${ok("geri", "Önceki hareket", "M15 5l-7 7 7 7")}
      ${ok("ileri", "Sonraki hareket", "M9 5l7 7-7 7")}
      <div class="mk-noktalar" aria-hidden="true">${HAREKETLER.map((_, i) => `<i${i === ILK_HAREKET ? ' class="secili"' : ""}></i>`).join("")}</div>
    </div>
  </section>
  <section class="mk-sahne mk-sahneler" aria-labelledby="mk-sahneler-baslik">
    <div class="kap">
      <h2 class="y-bolum" id="mk-sahneler-baslik" data-yazi="harf">Oyundan sahneler</h2>
      <div class="mk-galeri">
        <div class="mk-galeri__buyuk">${MIKATIA_SAHNELER.map((alt, i) => resim(`sahne-${i + 1}`, `sahne-${i + 1}-tel`, { alt, sinif: i ? "" : "secili" })).join("")}</div>
        <div class="mk-galeri__kucuk">${MIKATIA_SAHNELER.map((alt, i) => `<button type="button" aria-label="${alt}" aria-pressed="${!i}">${resim(`sahne-${i + 1}`, `sahne-${i + 1}-tel`)}</button>`).join("")}</div>
      </div>
    </div>
  </section>
</div>
<section class="mk-cizimler" aria-labelledby="mk-cizimler-baslik">
  <div class="kap">
    <h2 class="y-bolum" id="mk-cizimler-baslik" data-yazi="harf">Dünyayı kuran parçalar</h2>
    <p class="y-govde" data-yazi="satir">Orman ve zindan, tek tek çizilmiş bu parçaların üst üste gelmesiyle kuruluyor.</p>
    <div class="mk-sekmeler" role="tablist" aria-labelledby="mk-cizimler-baslik">${Object.entries(CIZIMLER)
      .map(([ad, liste], i) => `<button type="button" role="tab" id="mk-sekme-${i}" aria-controls="mk-panel-${i}" aria-selected="${!i}"${i ? ' tabindex="-1"' : ""}><span>${ad}</span><span>${liste.length}</span></button>`)
      .join("")}</div>
    <div class="mk-izgaralar">${Object.values(CIZIMLER)
      .map(
        (liste, i) => `
      <div class="mk-izgara" role="tabpanel" id="mk-panel-${i}" aria-labelledby="mk-sekme-${i}"${i ? " hidden" : ""}>
        ${liste.map(([ad, dosya, en, boy]) => `<figure><div><img src="${R}cizim-${dosya}.webp" width="${en}" height="${boy}" alt="" loading="lazy"></div><figcaption>${ad}</figcaption></figure>`).join("\n        ")}
      </div>`
      )
      .join("")}
    </div>
  </div>
</section>`;
}

sayfa({
  yol: "test1-mikatia",
  test: true,
  id: "mikatia-oyun",
  aktif: "mikatia",
  ust: "#06110e",
  betikler: ["mikatia"],
  baslik: `Mikatia · ${ISIM}`,
  aciklama: "Mikatia: elle çizilmiş bir 2D aksiyon RPG.",
  govde: mikatia,
});

/* ---------- Caravania ---------- */

sayfa({
  yol: "caravania",
  id: "caravania",
  aktif: "caravania",
  ust: "#b7dcd7", // fragman kapağının üst kenarı (gökyüzü)
  betikler: ["arayuz", "caravania"],
  baslik: `Caravania · ${ISIM}`,
  aciklama: "Caravania: piksel bir ticaret oyunu. Fragman, yürüyen kervan, tüccar odası ve gece kampı.",
  // Sahnelerin içini assets/js/caravania.js çizer (data-sahne)
  govde: (kok) => `<div id="caravania-sayfa">
  <section class="car-fragman" data-sahne="fragman"></section>
  <section class="car-sahne car-sahne--gunduz">
    <div class="car-sahne__yazi"><div class="kap">
      <h1><img class="car-logo" src="${kok}assets/img/caravania/logo.png" width="330" height="94" alt="Caravania"></h1>
      <h2 class="y-bolum">Her yolculuk yeni bir hikâye.</h2>
      <p class="y-govde">Bir kervanbaşı ticaret ve keşif dolu bir yolculuğa çıkar. Uzak diyarları keşfeder, yeni tüccarlarla tanışır ve kervanını büyüterek uçsuz bucaksız çöl yollarında kendi hikâyesini yazar.</p>
    </div></div>
    <div class="car-tuval" data-sahne="yolculuk"></div>
  </section>
  <section class="car-ticaret">
    <div class="car-ticaret__ic">
      <h2 class="y-bolum">Tüccar odası</h2>
      <p class="y-govde y-pc">Tüccarların üstüne gel, ne sattıklarını gör. Sağdaki ilan panosuna tıklayıp bir görev al.</p>
      <p class="y-govde y-tel">Tüccarlara dokun, ne sattıklarını gör. İlan panosuna dokunup bir görev al.</p>
      <div data-sahne="ticaret"></div>
      <p class="car-ipucu y-tel"><span class="car-ipucu__ok car-ipucu__ok--sol" aria-hidden="true">‹</span>Odada gezmek için parmağını sağa sola kaydır<span class="car-ipucu__ok car-ipucu__ok--sag" aria-hidden="true">›</span></p>
    </div>
  </section>
  <section class="car-sahne car-sahne--gece">
    <div class="car-sahne__yazi"><div class="kap">
      <h2 class="y-bolum">Gece olunca kampı koru</h2>
      <p class="y-govde y-pc">Karanlıkta kampa haydutlar ve vahşi hayvanlar yaklaşır. Üstlerine tıklayıp geri püskürt.</p>
      <p class="y-govde y-tel">Karanlıkta kampa haydutlar ve vahşi hayvanlar yaklaşır. Üstlerine dokunup geri püskürt.</p>
    </div></div>
    <div class="car-tuval" data-sahne="kamp"></div>
  </section>
  <section class="car-parcalar">
    <div class="kap">
      <div class="car-parcalar__bas">
        <h2 class="y-bolum">Dünyayı kuran parçalar</h2>
        <p class="y-govde">Şehirler, bitkiler, kasalar ve düşmanlar. Oyunun dünyası bu küçük parçaların bir araya gelmesiyle kuruluyor.</p>
      </div>
      <div class="car-parcalar__sekmeler" data-sahne="parcalar"></div>
    </div>
  </section>
</div>`,
});

/* ---------- Bana ulaş ---------- */

sayfa({
  yol: "hakkimda",
  id: "hakkimda",
  aktif: "hakkimda",
  betikler: ["iletisim"],
  baslik: `Bana ulaş · ${ISIM}`,
  aciklama: `${ISIM} ile ArtStation ya da e-posta üzerinden iletişim.`,
  govde: (kok) => `<div class="iletisim" id="hakkimda-sayfa">
  <div class="sahne" aria-hidden="true">
    ${[1, 2, 3, 4]
      .map((i) => {
        // Dik telefonda gökyüzü, kale ve sis tek resimdir (zaten birlikte kayarlar): 1 numara üçünü taşır, 2 ve 3 boş kalır
        const klasor = `${kok}assets/img/eserler/asheswatch/`;
        const tel = i === 1 ? klasor + "sahne-arka-telefon.jpg" : i === 4 ? klasor + "sahne-on-telefon.webp" : "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";
        const sinif = i === 4 ? "" : i === 1 ? ' class="sahne__uzak"' : ' class="sahne__uzak sahne__bos"';
        return `<picture><source media="${TELEFON}" srcset="${tel}"><img${sinif} src="${klasor}katman-${i}.${i === 1 ? "jpg" : "webp"}" alt="" draggable="false"></picture>`;
      })
      .join("\n    ")}
  </div>
  <section class="iletisim__bolum">
    <div class="kap">
      <div class="iletisim__yazi yukari-gel">
        <h1 class="y-bolum" data-yazi="harf">Bir projen mi var?</h1>
        <p class="y-giris">Bana ArtStation ya da e-posta üzerinden ulaşabilirsin.</p>
        <a class="y-bolum" href="${ARTSTATION}" target="_blank" rel="noopener">ArtStation ↗</a>
      </div>
      <form class="mail" action="${EPOSTA}" novalidate>
        <input type="email" name="eposta" autocomplete="email" placeholder="E-posta adresin" aria-label="E-posta adresin">
        <textarea name="mesaj" rows="6" placeholder="Mesajın" aria-label="Mesajın"></textarea>
        <div data-dil-yok><button type="submit">Gönder →</button><span role="status"></span></div>
      </form>
    </div>
  </section>
</div>`,
});

/* ---------- Seslerin dosyadan açılan site için kopyası ---------- */

// Site internet sunucusu olmadan (index.html'e çift tıklayarak) açılınca tarayıcı mp3 dosyalarını okutmaz.
// Bu yüzden her sesin .mp3.js kopyası da tutulur; yalnızca o durumda kullanılır.
for (const klasor of readdirSync(join(KOK, "assets", "ses"))) {
  const yol = join(KOK, "assets", "ses", klasor);
  for (const ad of readdirSync(yol).filter((a) => a.endsWith(".mp3"))) {
    const hedef = join(yol, ad + ".js");
    const icerik = `window.__ftbSesVerisi = "${readFileSync(join(yol, ad)).toString("base64")}";\n`;
    if (!existsSync(hedef) || readFileSync(hedef, "utf8") !== icerik) writeFileSync(hedef, icerik);
  }
}
