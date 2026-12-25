/* Mikatia: Paladin'in hareketleri, sahne galerisi ve çizim sekmeleri */

(function () {
  "use strict";

  const azHareket = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const bekle = (ms) => new Promise((r) => setTimeout(r, ms));

  /* ---------- Menü: açık zeminli bölümün üstünde koyu yazı ---------- */

  const menu = document.querySelector(".menu");
  const cizimler = document.querySelector(".mk-cizimler");
  const menuRengi = () => {
    const r = cizimler.getBoundingClientRect();
    menu.classList.toggle("koyu-yazi", r.top < 46 && r.bottom > 46); // 46: menü yazısının ortası
  };
  addEventListener("scroll", menuRengi, { passive: true });
  addEventListener("resize", menuRengi, { passive: true });
  menuRengi();

  /* ---------- Kahraman ---------- */

  // Kareler ve hızları oyundaki gibi: [kare sayısı, saniyedeki kare]
  const KLIP = {
    dur: [8, 4],
    "dur-baltasiz": [8, 4],
    kos: [10, 12],
    zipla: [7, 12],
    vur: [8, 14],
    firlat: [7, 20],
    kalkan: [8, 14],
  };
  // Hareketi azaltılmış ekranda gösterilen tek kare
  const DURGUN = { kos: 0, zipla: 1, vur: 3, firlat: 2, kalkan: 3 };
  const paladin = document.querySelector(".mk-paladin");
  const bolum = paladin.closest("section");
  const dugmeler = [...document.querySelectorAll(".mk-hareketler button")];
  const noktalar = [...document.querySelectorAll(".mk-noktalar i")];
  const seritler = {};
  let secili = dugmeler.findIndex((d) => d.getAttribute("aria-pressed") === "true");
  let oyun = 0; // her yeni seçimde artar; eski döngü kendini bununla bitirir
  let ekranda = false;
  let hazir = null;

  function yukle() {
    if (!hazir)
      hazir = Promise.all(
        Object.keys(KLIP).map(async (ad) => {
          const resim = new Image();
          resim.src = `${paladin.dataset.yol}paladin-${ad}.webp`;
          await resim.decode().catch(() => {});
          const el = document.createElement("i");
          el.style.backgroundImage = `url("${resim.src}")`;
          el.style.backgroundSize = `${KLIP[ad][0] * 100}% 100%`;
          paladin.appendChild(el);
          seritler[ad] = el;
        })
      );
    return hazir;
  }

  function kare(ad, no) {
    for (const a in seritler) seritler[a].classList.toggle("gorunur", a === ad);
    seritler[ad].style.backgroundPosition = `${(no / (KLIP[ad][0] - 1)) * 100}% 0`;
  }

  // Klibin karelerini sırayla gösterir; seçim değişince ya da bölüm ekrandan çıkınca false döner
  async function oynat(ad, benim, bas = 0, son = KLIP[ad][0], hiz = KLIP[ad][1]) {
    for (let i = bas; i < son; i++) {
      if (benim !== oyun) return false;
      kare(ad, i);
      await bekle(1000 / hiz);
    }
    return benim === oyun;
  }

  // Yükselirken zıplama, inerken düşme, yere değince iniş kareleri
  async function zipla(benim) {
    const yay = paladin.animate(
      [
        { translate: "0 0", easing: "cubic-bezier(0.2, 0.7, 0.4, 1)" },
        { translate: "0 -24%", easing: "cubic-bezier(0.6, 0, 0.8, 0.3)" },
        { translate: "0 0" },
      ],
      { duration: 640 }
    );
    const bitti = (await oynat("zipla", benim, 0, 3, 9.4)) && (await oynat("zipla", benim, 3, 5, 6.25)) && (await oynat("zipla", benim, 5));
    if (!bitti) yay.cancel();
    return bitti;
  }

  async function birTur(ad, benim) {
    if (ad === "kos") return oynat("kos", benim);
    if (ad === "zipla") return (await zipla(benim)) && oynat("dur", benim, 0, 5);
    if (ad === "vur") return (await oynat("vur", benim, 2)) && oynat("dur", benim, 0, 5); // oyunda da üçüncü kareden başlar
    if (ad === "firlat") return (await oynat("firlat", benim)) && (await oynat("dur-baltasiz", benim, 0, 4)) && oynat("dur", benim, 0, 4);
    return (await oynat("kalkan", benim)) && oynat("dur-baltasiz", benim, 0, 5);
  }

  async function basla() {
    const benim = ++oyun;
    await yukle();
    if (benim !== oyun) return;
    const ad = dugmeler[secili].dataset.klip;
    if (azHareket) return kare(ad, DURGUN[ad]);
    while (await birTur(ad, benim));
  }

  function sec(no) {
    secili = (no + dugmeler.length) % dugmeler.length;
    dugmeler.forEach((d, i) => d.setAttribute("aria-pressed", i === secili));
    noktalar.forEach((n, i) => n.classList.toggle("secili", i === secili));
    if (ekranda) basla();
  }
  dugmeler.forEach((d, i) => d.addEventListener("click", () => sec(i)));
  document.querySelector(".mk-ok--geri").addEventListener("click", () => sec(secili - 1));
  document.querySelector(".mk-ok--ileri").addEventListener("click", () => sec(secili + 1));

  // Şeritler bölüme bir ekran kala iner; oynatma yalnızca bölüm ekrandayken sürer
  const yaklasti = new IntersectionObserver(
    (k) => {
      if (!k.some((o) => o.isIntersecting)) return;
      yaklasti.disconnect();
      yukle();
    },
    { rootMargin: "100% 0px" }
  );
  yaklasti.observe(bolum);
  let gorunur = false;
  const durumaBak = () => {
    const acik = gorunur && !document.hidden;
    if (acik === ekranda) return;
    ekranda = acik;
    if (acik) basla();
    else oyun++;
  };
  new IntersectionObserver((k) => {
    gorunur = k[k.length - 1].isIntersecting;
    durumaBak();
  }).observe(bolum);
  document.addEventListener("visibilitychange", durumaBak);

  /* ---------- Oyundan sahneler ---------- */

  const buyukler = [...document.querySelectorAll(".mk-galeri__buyuk picture")];
  const kucukler = [...document.querySelectorAll(".mk-galeri__kucuk button")];
  kucukler.forEach((d, i) =>
    d.addEventListener("click", () => {
      kucukler.forEach((e, n) => e.setAttribute("aria-pressed", n === i));
      buyukler.forEach((e, n) => e.classList.toggle("secili", n === i));
    })
  );

  /* ---------- Çizim sekmeleri ---------- */

  const sekmeler = [...document.querySelectorAll(".mk-sekmeler button")];
  const sekmeSec = (i) =>
    sekmeler.forEach((s, n) => {
      s.setAttribute("aria-selected", n === i);
      s.tabIndex = n === i ? 0 : -1;
      document.getElementById(s.getAttribute("aria-controls")).hidden = n !== i;
    });
  sekmeler.forEach((s, i) => {
    s.addEventListener("click", () => sekmeSec(i));
    s.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const yeni = (i + (e.key === "ArrowRight" ? 1 : sekmeler.length - 1)) % sekmeler.length;
      sekmeSec(yeni);
      sekmeler[yeni].focus();
    });
  });
})();
