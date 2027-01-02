/* TR / EN dil değiştirici
   Menüdeki TR ve EN'e tıklayınca bütün sitenin yazıları değişir. Seçim tarayıcıda hatırlanır.
   Yeni bir yazı eklersen İngilizcesini aşağıdaki SOZLUK'e "Türkçe": "English" diye ekle. */

(function () {
  "use strict";

  const SOZLUK = {
    // Ortak: menü, alt bilgi, kapak
    "Ana sayfa": "Home",
    "Galeri": "Gallery",
    "Bana ulaş": "Contact me",
    "BANA ULAŞ": "CONTACT ME",
    "E-posta": "Email",
    "Aşağı kaydır": "Scroll down",
    "Dokun veya aşağı kaydır": "Tap or scroll down",
    "2D Oyun Çizimi & İllüstrasyonlar": "2D Game Art & Illustrations",
    "Anasayfa": "Home",
    "Portfolyo": "Portfolio",
    "folyo": "folio",
    "Derinlik için dokun": "Tap for depth",
    "Kayboldun. Bu yol ormanda bir yere çıkmıyor.": "You're lost. This path leads nowhere in the forest.",
    "2D Oyun Sanatı ve İllüstrasyon": "2D Game Art & Illustration",
    "© 2026 Furkan Taha Bozyiğit. Tüm hakları saklıdır.": "© 2026 Furkan Taha Bozyiğit. All rights reserved.",
    "Ben Furkan.": "I'm Furkan.",
    "2D oyun sanatçısı ve konsept artistim. Grafik tasarım okurken oyunlara çizmeye başladım. Şu an iki bağımsız oyunun görsel dünyasını kuruyorum: elle boyanan bir macera olan Mikatia ve piksel bir ticaret oyunu olan Caravania.":
      "I'm a 2D game artist and concept artist. I started drawing for games while studying graphic design. Right now I'm building the visual worlds of two indie games: Mikatia, a hand-painted adventure, and Caravania, a pixel art trading game.",

    // Galeri
    "İllüstrasyonlar": "Illustrations",
    "Oyunlar, kapaklar ve kişisel projeler için çizdiğim ortamlar, karakterler ve süreç çalışmaları.":
      "Environments, characters and process work I drew for games, covers and personal projects.",
    "Diğer Konseptlerim ve Eskizlerim": "My Other Concepts & Sketches",
    "Çevre": "Environment",
    "Ortam": "Environment",
    "Karakter": "Character",
    "Eskiz ve süreç": "Sketch and process",
    "Kapak ve illüstrasyon": "Cover and illustration",
    "Gün batımında şövalye": "Knight at sunset",
    "Kaleye bakan karakter": "Character facing the castle",
    "Kule": "Tower",
    "Kayalıklar": "Rocks",
    "Bitkiler eskizi": "Plants sketch",
    "Separatörler": "Separators",

    // Eser sayfaları
    "Tıkla ve önizle": "Click to preview",
    "Katmanlar": "Layers",
    "Tek tek görmek için dokun": "Tap one to see it on its own",
    "1. katman": "Layer 1",
    "2. katman": "Layer 2",
    "3. katman": "Layer 3",
    "4. katman": "Layer 4",
    "Arka plan, sis ve kale": "Background, mist and castle",
    "Uzak tepeler": "Distant hills",
    "Toprak ve ot dokusu": "Soil and grass texture",
    "Ağaçlar, çalılar ve koyunlar": "Trees, bushes and sheep",
    "Gökyüzü ve dağlar": "Sky and mountains",
    "Kale ve köprü": "Castle and bridge",
    "Sis": "Mist",
    "Yol ve atlı": "Road and rider",
    "Gökyüzü": "Sky",
    "Kale ve tepe": "Castle and hill",
    "Tarla, çit ve koşan atlı": "Field, fence and galloping rider",
    "Mızraklı süvari": "Cavalryman with a lance",
    "Arka plan, orman ve dere": "Background, forest and stream",
    "Kıyı ve çimenler": "Bank and grass",
    "Geyik ve yavrusu": "Deer and fawn",
    "Ön plan bitkileri": "Foreground plants",
    "Şelaleler": "Waterfalls",
    "Ejderha": "Dragon",
    "Sütunlar ve yolcular": "Pillars and travellers",
    "Işık ve su damlaları": "Light and water drops",
    "Kayalıklar ve kum": "Rocks and sand",
    "Öndeki kayalar": "Foreground rocks",
    "Deve": "Camel",
    "Daha fazlası için aşağı kaydır": "Scroll down for more",
    "Diğer işler": "More work",
    "Eski hali": "Old version",
    "Yeni hali": "After",
    "Bu çalışma, daha önce çizdiğim bir görselin yeniden çizimi. Eski hali:":
      "This piece is a repaint of an artwork I drew earlier. The old version:",
    "Shaderlı": "With Shader",
    "Shadersız": "Non Shader",
    "Gölgesiz": "Before shading",
    "Gölgeli": "Shaded",
    "İlk aşama": "First stage",
    "Son hali": "Final",
    "Kahverengi": "Brown",
    "Yeşil": "Green",
    "Mavi": "Blue",
    "Sarı": "Yellow",
    "Turuncu": "Orange",

    // Ragamaya
    "Yapım aşamaları": "Stages",
    "1. aşama": "Stage 1",
    "2. aşama": "Stage 2",
    "3. aşama": "Stage 3",
    "4. aşama": "Stage 4",
    "Karakterler": "Characters",
    "Silahlar": "Weapons",
    "Süreç": "Process",
    "Baykuş Savaşçı": "Owl Warrior",
    "Uçurucu 1": "Flyer 1",
    "Uçurucu 2": "Flyer 2",
    "Zırh": "Armor",
    "Silah": "Weapon",
    "Seviye": "Tier",
    "Asa": "Staff",
    "Balta": "Axe",
    "Gürz": "Mace",
    "Mızrak": "Spear",
    "Pozlar": "Poses",
    "Ortam konseptleri": "Environment concepts",

    // Mikatia
    "Bir Paladin, bir balta ve ormanın altında bekleyen zindanlar.": "A Paladin, an axe and the dungeons waiting beneath the forest.",
    "Tür": "Genre",
    "2D aksiyon RPG": "2D action RPG",
    "Görsel dünya": "Art style",
    "Elle çizilmiş": "Hand-drawn",
    "Durum": "Status",
    "Erken geliştirme": "Early development",
    "Elle çizilmiş bir Orta Çağ masalı": "A hand-drawn medieval tale",
    "Paladin ormanda ilerler, taş kapıların ardındaki zindanlara iner. Her ağaç, taş ve kapı tek tek elle çizildi.": "The Paladin makes his way through the forest and down into the dungeons behind stone gates. Every tree, stone and door was drawn by hand.",
    "Oyunun kahramanı. Baltasıyla vurur, fırlatır; baltası elinde değilken kalkanıyla dövüşür.": "The hero of the game. He strikes with his axe and throws it; when it leaves his hand, he fights with his shield.",
    "Koşu": "Run",
    "Ormanda ve zindanda yol alır.": "Makes his way through forest and dungeon.",
    "Zıplama": "Jump",
    "Kayaların ve boşlukların üzerinden geçer.": "Clears rocks and gaps.",
    "Balta vuruşu": "Axe strike",
    "Yakındaki düşmana ağır bir darbe.": "A heavy blow to a nearby enemy.",
    "Balta fırlatma": "Axe throw",
    "Balta düşmanların arasından geçer, en arkadakine saplanır.": "The axe flies through enemies and sticks in the last one.",
    "Kalkan vuruşu": "Shield bash",
    "Baltası elinde değilken kalkanıyla vurur.": "Strikes with his shield when the axe is out of his hand.",
    "Önceki hareket": "Previous move",
    "Sonraki hareket": "Next move",
    "Oyundan sahneler": "Scenes from the game",
    "Orman ve zindan, tek tek çizilmiş bu parçaların üst üste gelmesiyle kuruluyor.": "The forest and the dungeon are built by layering these individually drawn pieces.",
    "Zindan": "Dungeon",
    "Zindan kapısı": "Dungeon gate",
    "Yaşlı ağaç": "Old tree",
    "Orman ağacı": "Forest tree",
    "Taşlar": "Stones",
    "Orman çiçeği": "Forest flower",
    "Yapraklı dal": "Leafy branch",
    "Zindan duvarı": "Dungeon wall",
    "Tuğla kemer": "Brick arch",
    "Taş sütun": "Stone column",
    "Yıkık tuğlalar": "Fallen bricks",
    "Zindan kapısına koşan Paladin": "The Paladin running towards the dungeon gate",
    "Ormanda zıplayan Paladin": "The Paladin jumping in the forest",
    "Zindanın içinde Paladin": "The Paladin inside the dungeon",
    "Işık huzmelerinin altında Paladin": "The Paladin under beams of light",
    "Mikatia: elle çizilmiş bir 2D aksiyon RPG.": "Mikatia: a hand-drawn 2D action RPG.",

    // Caravania
    "Her yolculuk yeni bir hikâye.": "Every journey is a new story.",
    "Bir kervanbaşı ticaret ve keşif dolu bir yolculuğa çıkar. Uzak diyarları keşfeder, yeni tüccarlarla tanışır ve kervanını büyüterek uçsuz bucaksız çöl yollarında kendi hikâyesini yazar.":
      "A caravan leader sets out on a journey full of trade and discovery. He explores distant lands, meets new merchants and grows his caravan, writing his own story along endless desert roads.",
    "Tüccar odası": "The merchants' room",
    "Tüccarların üstüne gel, ne sattıklarını gör. Sağdaki ilan panosuna tıklayıp bir görev al.":
      "Hover over the merchants to see what they sell. Click the notice board on the right to pick up a quest.",
    "Tüccarlara dokun, ne sattıklarını gör. İlan panosuna dokunup bir görev al.":
      "Tap the merchants to see what they sell. Tap the notice board to pick up a quest.",
    "Karanlıkta kampa haydutlar ve vahşi hayvanlar yaklaşır. Üstlerine dokunup geri püskürt.":
      "In the dark, bandits and wild animals close in on the camp. Tap them to drive them back.",
    "Gece olunca kampı koru": "Defend the camp at night",
    "Karanlıkta kampa haydutlar ve vahşi hayvanlar yaklaşır. Üstlerine tıklayıp geri püskürt.":
      "In the dark, bandits and wild animals close in on the camp. Click them to drive them back.",
    "Dünyayı kuran parçalar": "The pieces that build the world",
    "Şehirler, bitkiler, kasalar ve düşmanlar. Oyunun dünyası bu küçük parçaların bir araya gelmesiyle kuruluyor.":
      "Cities, plants, crates and enemies. The game's world is built by putting these small pieces together.",
    "Varyasyonlar": "Variations",
    "Odada gezmek için parmağını sağa sola kaydır": "Swipe left or right to look around the room",
    "Sola dokun": "Tap left",
    "binek ekle": "add a mount",
    "Sağa dokun": "Tap right",
    "binek çıkar": "remove a mount",
    "Yukarı kaydır": "Swipe up",
    "sonraki binek": "next mount",
    "Aşağı kaydır": "Swipe down",
    "önceki binek": "previous mount",
    "↔ renk · ↕ binek": "↔ colour · ↕ mount",
    "Kervan": "Caravan",
    "Renk": "Color",
    "Yük": "Load",
    "Bineği çıkar": "Remove animal",
    "Püskürtülen düşman": "Enemies repelled",
    "At": "Horse",
    "Deve": "Camel",
    "Eşek": "Donkey",
    "Binicili": "With rider",
    "Yüklü": "Loaded",
    "Yüksüz": "Unloaded",
    "Orijinal": "Original",
    "Kestane": "Chestnut",
    "Doru": "Bay",
    "Krem": "Cream",
    "Kum": "Sand",
    "Kül": "Ash",
    "Gri": "Gray",
    "Koyu": "Dark",
    "Manzara": "Scenery",
    "Köy ve kamp": "Village and camp",
    "Doğa": "Nature",
    "Binekler": "Mounts",
    "Ticaret": "Trade",
    "Portal kayaları": "Portal rocks",
    "Uzak manzara": "Distant landscape",
    "Yol": "Road",
    "Köy evi": "Village house",
    "Zemin parçaları": "Ground tiles",
    "Küçük çadır": "Small tent",
    "Çadır": "Tent",
    "Çit": "Fence",
    "Sol duvar": "Left wall",
    "Sağ duvar": "Right wall",
    "Ateş": "Fire",
    "Tabela": "Signpost",
    "Orman": "Forest",
    "Palmiye": "Palm tree",
    "Ters palmiye": "Flipped palm tree",
    "Kaktüs": "Cactus",
    "Çalı": "Bush",
    "Kuru ot (açık)": "Dry grass (light)",
    "Kuru ot (koyu)": "Dry grass (dark)",
    "Çimen şeridi (açık)": "Grass strip (light)",
    "Çimen şeridi (koyu)": "Grass strip (dark)",
    "Kum tepeleri": "Sand dunes",
    "Çimen": "Grass",
    "Çimen (açık)": "Grass (light)",
    "Çimen (koyu)": "Grass (dark)",
    "Düz kaya": "Flat rock",
    "Göçük kaya": "Dented rock",
    "Taşlı kaya": "Stony rock",
    "Yosunlu kaya": "Mossy rock",
    "Kaya gölgesi": "Rock shadow",
    "Küçük gölge": "Small shadow",
    "Zemin döngüsü": "Ground loop",
    "Karakter 1": "Character 1",
    "Karakter 2": "Character 2",
    "Karakter 3": "Character 3",
    "Karakter 4": "Character 4",
    "Kervanbaşı": "Caravan leader",
    "Haydut": "Bandit",
    "Kurt": "Wolf",
    "Gergedan": "Rhino",
    "Havuç": "Carrots",
    "Marul": "Lettuce",
    "Buğday": "Wheat",
    "Buğday sandığı": "Wheat crate",
    "Havuç sandığı": "Carrot crate",
    "Marul sandığı": "Lettuce crate",

    // Bana ulaş
    "Bir projen mi var?": "Have a project?",
    "Bana ArtStation ya da e-posta üzerinden ulaşabilirsin.": "You can reach me through ArtStation or email.",
    // Arama sonuçlarında ve paylaşım kartlarında görünen açıklamalar
    "Oyunlar, kapaklar ve kişisel projeler için çizilmiş ortamlar, karakterler ve süreç çalışmaları.": "Environments, characters and process work drawn for games, covers and personal projects.",
    "Caravania: piksel bir ticaret oyunu. Fragman, yürüyen kervan, tüccar odası ve gece kampı.": "Caravania: a pixel art trading game. Trailer, travelling caravan, merchant room and night camp.",
    "Furkan Taha Bozyiğit ile ArtStation ya da e-posta üzerinden iletişim.": "Get in touch with Furkan Taha Bozyiğit through ArtStation or email.",
    "Mikatia: elle çizilmiş bir 2D aksiyon macera oyunu.": "Mikatia: a hand-drawn 2D action adventure game.",
    "2D oyun sanatçısı ve konsept artist Furkan Taha Bozyiğit’in portfolyosu: ortamlar, karakterler ve geliştirilen oyunlar Mikatia ile Caravania.": "Portfolio of 2D game artist and concept artist Furkan Taha Bozyiğit: environments, characters and two games in development, Mikatia and Caravania.",
    "Suncrest Castle – vadide bir kale": "Suncrest Castle: a castle in the valley",
    "Asheswatch: dumanlı tepede karanlık kale": "Asheswatch: a dark castle on a smoky hill",
    "Two Cavalry: tepedeki kale ve iki atlı": "Two Cavalry: a hilltop castle and two riders",
    "Deer in the Mist: sisli ormanda dereden su içen geyik ve yavrusu": "Deer in the Mist: a deer and her fawn drinking from a stream in a misty forest",
    "Çöl Gezgini": "Dustwalker",
    "Çöl Gezgini: gün batımında tozlu çölde yürüyen dikenli dinozor": "Dustwalker: a spiked dinosaur walking through a dusty desert at sunset",
    "Dragon Waterfall: şelaleler arasında uçan ejderha": "Dragon Waterfall: a dragon flying among waterfalls",
    "Fallen Guardian: ayı postlu kanatlı şövalye": "Fallen Guardian: a winged knight in a bear pelt",
    "Desert Environment: çölde yüklü bir deve": "Desert Environment: a loaded camel in the desert",
    "Pluvia Cover Art: mağarada fenerli sarı pelerinli karakter": "Pluvia Cover Art: a character in a yellow cloak with a lantern in a cave",
  };

  const ANAHTAR = "ftb-dil";
  const depo = window.__ftbDepo; // sayfalar arası hafıza (her sayfanın başındaki betikte)
  const dinleyiciler = new Set();
  const asil = new WeakMap(); // her yazının Türkçe hali
  let gozcu = null;

  // ' ve ’ aynı sayılır; "At · Yüklü · Kestane" gibi birleşik etiketler parça parça çevrilir
  const nz = (s) => s.replace(/[’‘]/g, "'");
  const SOZLUK_N = {};
  for (const k in SOZLUK) SOZLUK_N[nz(k)] = SOZLUK[k];

  function ingilizcesi(metin) {
    const t = metin.trim();
    if (!t) return null;
    let hedef = SOZLUK_N[nz(t)] || null;
    if (!hedef && t.indexOf(" · ") > 0)
      hedef = t
        .split(" · ")
        .map((x) => SOZLUK_N[nz(x)] || x)
        .join(" · ");
    if (!hedef || hedef === t) return null;
    return metin.replace(t, () => hedef);
  }

  function kayitliDil() {
    return depo.oku(ANAHTAR, true) === "en" ? "en" : "tr";
  }

  // en/ klasöründeki sayfalar baştan İngilizce yazılmıştır (sayfa üreteci çevirir); orada dil hep İngilizce
  const sayfaDili = document.documentElement.getAttribute("lang") === "en" ? "en" : "tr";
  if (sayfaDili === "en") depo.yaz(ANAHTAR, "en", true);
  let aktif = sayfaDili === "en" ? "en" : kayitliDil();

  function yaziyaUygula(n, dil) {
    const p = n.parentElement;
    if (!p || p.closest("script, style, textarea, [data-dil-yok]")) return;
    const su = n.nodeValue || "";
    if (dil === "tr") {
      if (asil.has(n) && asil.get(n) !== su) n.nodeValue = asil.get(n);
      return;
    }
    const yeni = ingilizcesi(su);
    if (yeni) {
      asil.set(n, su);
      n.nodeValue = yeni;
    } else if (asil.has(n) && ingilizcesi(asil.get(n)) !== su) asil.delete(n); // yazı sonradan değişmiş
  }

  function uygula(kok, dil) {
    if (gozcu) gozcu.disconnect();
    if (kok.nodeType === 3) yaziyaUygula(kok, dil);
    else if (kok.nodeType === 1) {
      const w = document.createTreeWalker(kok, NodeFilter.SHOW_TEXT);
      let n;
      while ((n = w.nextNode())) yaziyaUygula(n, dil);
    }
    document.documentElement.lang = dil;
    izle();
  }

  // Sonradan eklenen yazılar da (pencereler, oyun sahneleri) seçili dile çevrilir
  function izle() {
    if (!gozcu)
      gozcu = new MutationObserver((kayitlar) => {
        if (aktif !== "en") return;
        for (const k of kayitlar) {
          if (k.type === "characterData") uygula(k.target, "en");
          else k.addedNodes.forEach((n) => uygula(n, "en"));
        }
      });
    gozcu.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  function dugmeleriGuncelle() {
    document.querySelectorAll("[data-dil]").forEach((d) => d.setAttribute("aria-pressed", String(d.dataset.dil === aktif)));
  }

  function sec(dil) {
    // Öbür dilin kendi sayfası var: oraya geçilir (sayfa geçişiyle). Türkçe sayfada İngilizce gösteriliyorsa TR yerinde döner.
    const karsi = document.body.dataset.karsi;
    if (karsi && dil !== sayfaDili && !(dil === "tr" && sayfaDili === "tr")) {
      depo.yaz(ANAHTAR, dil, true);
      const a = document.createElement("a");
      a.href = location.protocol === "file:" ? karsi : karsi.replace(/index\.html$/, "");
      a.hidden = true;
      document.body.appendChild(a);
      a.click();
      return;
    }
    // Harf harf gelen başlıklar bitmiş sayılır, yoksa çeviri yarım kalır
    if (window.FTB && window.FTB.yazilariBitir) window.FTB.yazilariBitir();
    aktif = dil;
    depo.yaz(ANAHTAR, dil, true);
    uygula(document.body, dil);
    dugmeleriGuncelle();
    dinleyiciler.forEach((f) => f(dil));
  }

  window.ftbDil = {
    aktif: () => aktif,
    sec,
    dinle: (f) => {
      dinleyiciler.add(f);
      return () => dinleyiciler.delete(f);
    },
  };

  document.querySelectorAll("[data-dil]").forEach((d) => d.addEventListener("click", () => sec(d.dataset.dil)));
  dugmeleriGuncelle();
  if (aktif === "en") uygula(document.body, "en");
  else izle();
})();
