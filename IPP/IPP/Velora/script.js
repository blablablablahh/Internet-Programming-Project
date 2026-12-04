'use strict';

const ICONS = {
  bag: '<path d="M5 7h14l1 14H4L5 7Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  user: '<circle cx="12" cy="7" r="4"/><path d="M4 22v-3a8 8 0 0 1 16 0v3"/>',
  heart: '<path d="M20 4.6a5.3 5.3 0 0 0-7.5 0l-.5.6-.5-.6A5.3 5.3 0 0 0 4 12l8 8 8-8a5.3 5.3 0 0 0 0-7.4Z"/>',
  search: '<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/>',
  truck: '<path d="M1 5h13v12H1zM14 9h5l4 5v3h-9"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="18" r="3"/>',
  return: '<path d="M5 7h10a7 7 0 0 1 0 14h-3M5 7l5-5M5 7l5 5"/>',
  sparkle: '<path d="m12 2 3 7 7 3-7 3-3 7-3-7-7-3 7-3 3-7Z"/>'
};
const ikon = ad =>
  `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[ad]||ICONS.sparkle}</svg>`;
const para = tutar => new Intl.NumberFormat('tr-TR', {
  style: 'currency',
  currency: 'TRY',
  maximumFractionDigits: 0
}).format(tutar);
const sayfa = document.body.dataset.sayfa;
document.addEventListener('velora-language', () => {
  if (sayfa === 'liste') listeyiGoster()
});
const parametreler = new URLSearchParams(location.search);
let bildirimZamani;

function bildir(metin) {
  const kutu = document.getElementById('bildirim');
  kutu.textContent = metin;
  kutu.hidden = false;
  clearTimeout(bildirimZamani);
  bildirimZamani = setTimeout(() => kutu.hidden = true, 3500)
}

function oku(anahtar, varsayilan) {
  try {
    return JSON.parse(localStorage.getItem(anahtar)) ?? varsayilan
  } catch {
    return varsayilan
  }
}

function kaydet(anahtar, deger) {
  try {
    localStorage.setItem(anahtar, JSON.stringify(deger));
    return true
  } catch {
    bildir('Tarayıcı depolaması kullanılamıyor. Projeyi Live Server ile açmayı deneyebilirsin.');
    return false
  }
}
// Tarayıcı depolamasındaki veriler, kullanılmadan önce doğrulanır.
function sepetDogrula(veri) {
  if (!Array.isArray(veri)) return [];
  const sonuc = [];
  for (const x of veri) {
    if (!x || !Number.isInteger(x.id) || !Number.isInteger(x.adet) || x.adet < 1 || x.adet > 10)
      continue;
    const urun = URUNLER.find(u => u.id === x.id);
    if (!urun || !urun.bedenler.includes(x.beden)) continue;
    const mevcut = sonuc.find(y => y.id === x.id && y.beden === x.beden);
    if (mevcut) mevcut.adet = Math.min(10, mevcut.adet + x.adet);
    else sonuc.push({
      id: x.id,
      beden: x.beden,
      adet: x.adet
    })
  }
  return sonuc
}
let sepet = sepetDogrula(oku('velora-sepet', []));
let favoriler = oku('velora-favoriler', []);
favoriler = Array.isArray(favoriler) ? [...new Set(favoriler.filter(id => URUNLER.some(u => u.id ===
  id)))] : [];

function sepetSayaci() {
  document.getElementById('sepet-sayisi').textContent = sepet.reduce((t, x) => t + x.adet, 0)
}

function sepetKaydet(yeni) {
  if (!kaydet('velora-sepet', yeni)) return false;
  sepet = yeni;
  sepetSayaci();
  return true
}

function toplamHesapla(liste) {
  const araToplam = liste.reduce((t, x) => t + URUNLER.find(u => u.id === x.id).fiyat * x.adet, 0);
  const kargo = araToplam === 0 || araToplam >= 2000 ? 0 : 79;
  return {
    araToplam,
    kargo,
    toplam: araToplam + kargo
  }
}

document.getElementById('ust-menu').innerHTML =
  `<div class="announcement">Kendin ol. Gücünü yansıt. &nbsp; · &nbsp; 2.000 TL ve üzeri ücretsiz kargo</div><div class="header-inner"><a class="logo" href="index.html" aria-label="Velora ana sayfa">VEL<em>O</em>RA</a><nav aria-label="Ana menü"><a href="index.html" ${sayfa==='liste'?'aria-current="page"':''}>Koleksiyon</a><a href="index.html?kategori=Elbise#koleksiyon">Elbiseler</a><a href="index.html?kategori=Triko#koleksiyon">Trikolar</a></nav><div class="header-actions"><a href="kayit.html" ${sayfa==='kayit'?'aria-current="page"':''}>${ikon('user')}<span class="action-label">Kayıt ol</span><span class="sr-only">Kayıt formu</span></a><a href="sepet.html" ${sayfa==='sepet'?'aria-current="page"':''}>${ikon('bag')}<span class="action-label">Sepetim</span><span class="sr-only">Sepetim, ürün sayısı</span><span class="count" id="sepet-sayisi">0</span></a></div></div>`;
sepetSayaci();
document.getElementById('alt-menu').innerHTML =
  `<div class="footer-inner"><div class="footer-brand"><a href="index.html" class="logo">VEL<em>O</em>RA</a><p>Üzerindeki en güçlü detay sensin.</p></div><div class="footer-links"><a href="index.html">Koleksiyon</a><a href="kayit.html">Kayıt ol</a><a href="sepet.html">Sepetim</a></div><div class="copyright"><span>© ${new Date().getFullYear()} Velora · Giyim mağazası okul projesi</span><span>HTML · CSS · JavaScript</span></div></div>`;
// Asıl JPG dosyası yoksa açıkça işaretlenmiş yer tutucu gösterilir.
function resim(urun, sinif = '', hemen = false) {
  return `<img src="${urun.resim}" data-yedek="resimler/urun-${String(urun.id).padStart(2,'0')}.svg" alt="${urun.ad}" class="${sinif}" ${hemen?'fetchpriority="high"':'loading="lazy"'} width="600" height="800">`
}
document.addEventListener('error', olay => {
  const gorsel = olay.target;
  if (gorsel instanceof HTMLImageElement && gorsel.dataset.yedek) {
    const yedek = gorsel.dataset.yedek;
    delete gorsel.dataset.yedek;
    gorsel.src = yedek;
    gorsel.alt += ' — fotoğraf dosyası bekleniyor'
  }
}, true);

function urunKarti(u) {
  return `<article class="product"><div style="position:relative"><a class="product-image" href="urun.html?id=${u.id}" aria-label="${u.ad} ürününü incele">${resim(u)}<span class="product-badge">${u.etiket}</span></a><button class="favorite" data-favori="${u.id}" aria-label="${u.ad} favorilere ekle veya çıkar" aria-pressed="${favoriler.includes(u.id)}">${ikon('heart')}</button></div><div class="product-info"><small>${u.kategori}</small><h3><a href="urun.html?id=${u.id}">${u.ad}</a></h3><div class="price-row"><span class="price">${para(u.fiyat)}</span><span class="color-label">${u.renk}</span></div></div></article>`
}
document.addEventListener('click', olay => {
  const buton = olay.target.closest('[data-favori]');
  if (!buton) return;
  const id = Number(buton.dataset.favori);
  const yeni = favoriler.includes(id) ? favoriler.filter(x => x !== id) : [...favoriler, id];
  if (!kaydet('velora-favoriler', yeni)) return;
  favoriler = yeni;
  buton.setAttribute('aria-pressed', favoriler.includes(id));
  bildir(favoriler.includes(id) ? 'Ürün favorilerine eklendi.' :
    'Ürün favorilerinden çıkarıldı.');
  if (sayfa === 'liste' && document.getElementById('sadece-favoriler').checked) listeyiGoster()
});

/* LİSTE SAYFASI */
const kategoriler = ['Tümü', 'Tişört', 'Bluz', 'Triko', 'Etek', 'Elbise', 'Pantolon', 'Dış Giyim',
  'Takım'
];
let kategori = parametreler.get('kategori') || 'Tümü';
if (!kategoriler.includes(kategori)) kategori = 'Tümü';
if (sayfa === 'liste') {
  document.getElementById('kategoriler').innerHTML = kategoriler.map(k =>
    `<button class="category" data-kategori="${k}" aria-pressed="${k===kategori}"><span>${k==='Tümü'?'Tüm ürünler':k}</span><span>${k==='Tümü'?URUNLER.length:URUNLER.filter(u=>u.kategori===k).length}</span></button>`
    ).join('');
  document.getElementById('kategoriler').addEventListener('click', e => {
    const b = e.target.closest('[data-kategori]');
    if (!b) return;
    kategori = b.dataset.kategori;
    document.querySelectorAll('[data-kategori]').forEach(x => x.setAttribute('aria-pressed',
      x === b));
    listeyiGoster()
  });
  ['arama', 'sirala', 'sadece-favoriler'].forEach(id => document.getElementById(id)
    .addEventListener('input', listeyiGoster));
  listeyiGoster();
}

function listeyiGoster() {
  const arama = document.getElementById('arama').value.trim().toLocaleLowerCase('tr-TR').replaceAll(
    'ı', 'i');
  let sonuc = URUNLER.filter(u => (kategori === 'Tümü' || u.kategori === kategori) && (u.ad + ' ' +
      u.renk + ' ' + VeloraI18n.translate(u.ad + ' ' + u.renk, 'en')).toLocaleLowerCase('tr-TR')
    .replaceAll('ı', 'i').includes(arama) && (!document.getElementById('sadece-favoriler')
      .checked || favoriler.includes(u.id)));
  const sira = document.getElementById('sirala').value;
  if (sira === 'artan') sonuc.sort((a, b) => a.fiyat - b.fiyat);
  if (sira === 'azalan') sonuc.sort((a, b) => b.fiyat - a.fiyat);
  if (sira === 'isim') sonuc.sort((a, b) => VeloraI18n.translate(a.ad).localeCompare(VeloraI18n
    .translate(b.ad), VeloraI18n.language));
  document.getElementById('urun-listesi').innerHTML = sonuc.length ? sonuc.map(urunKarti).join('') :
    '<div class="empty"><h2>Bu seçkide ürün bulunamadı.</h2><p>Aramanı veya filtrelerini değiştirebilirsin.</p><button class="button secondary" id="filtre-sifirla">Filtreleri temizle</button></div>';
  document.getElementById('sonuc-sayisi').textContent = sonuc.length + ' parça, senin stilin.';
  document.getElementById('liste-sonu').textContent = sonuc.length + ' ürünün tamamını gördün.';
  document.getElementById('filtre-sifirla')?.addEventListener('click', () => {
    kategori = 'Tümü';
    document.getElementById('arama').value = '';
    document.getElementById('sadece-favoriler').checked = false;
    document.getElementById('sirala').value = 'onerilen';
    document.querySelectorAll('[data-kategori]').forEach(x => x.setAttribute('aria-pressed', x
      .dataset.kategori === 'Tümü'));
    listeyiGoster()
  })
}

/* DETAY SAYFASI: Liste bağlantısındaki ?id=... değeri kullanılır. */
if (sayfa === 'detay') {
  const id = Number(parametreler.get('id'));
  const urun = URUNLER.find(u => u.id === id);
  const alan = document.getElementById('urun-detayi');
  if (!urun) {
    alan.innerHTML =
      '<div class="empty"><h1 class="page-title">Ürün bulunamadı.</h1><p>Listeden bir ürün seçerek detaylarını inceleyebilirsin.</p><a class="button" href="index.html">Koleksiyonu keşfet</a></div>'
  } else {
    document.title = urun.ad + ' | Velora';
    document.getElementById('urun-iz').textContent = urun.ad;
    alan.innerHTML =
      `<div class="detail"><div>${resim(urun,'detail-photo',true)}<p class="demo-note">Görseldeki aksesuarlar stil önerisidir; ürün kapsamına dahil olduğu varsayılmaz.</p></div><section class="detail-content"><span class="eyebrow">VELORA / ${urun.kategori}</span><h1>${urun.ad}</h1><p class="description">${urun.aciklama}</p><div class="detail-price">${para(urun.fiyat)}</div><p class="demo-note">KDV dahil örnek fiyat · Beden ve stok seçenekleri temsilidir.</p><span class="field-label">Renk</span><span class="color-choice">${urun.renk}</span><span class="field-label" id="beden-baslik">Beden seç</span><div class="sizes" role="group" aria-labelledby="beden-baslik">${urun.bedenler.map(b=>`<button class="size" data-beden="${b}" aria-pressed="false">${b}</button>`).join('')}</div><span id="beden-hatasi" class="error" role="status"></span><button class="button dark wide" id="sepete-ekle">${ikon('bag')} Sepete ekle</button><a class="button secondary wide" href="sepet.html">Sepetimi görüntüle</a><details open><summary>Ürün özellikleri</summary><ul>${urun.detaylar.map(d=>`<li>${d}</li>`).join('')}</ul></details><details><summary>Kumaş ve doku</summary><p>${urun.doku}. Kesin kumaş bileşimi ve lif oranları etiket bilgisi olmadan doğrulanamaz.</p></details><details><summary>Nasıl kombinlenir?</summary><p>${urun.kombin}</p></details><details><summary>Bakım ve teslimat</summary><p>Bakım için ürünün kendi etiketindeki talimatları esas al. Bu okul projesinde gerçek satış, ödeme veya gönderim yapılmaz. Kargo tutarı örnek hesaplamadır.</p></details></section></div><section class="related"><h2>Stiline eşlik etsin</h2><div class="grid">${URUNLER.filter(u=>u.id!==urun.id).sort((a,b)=>Number(b.kategori===urun.kategori)-Number(a.kategori===urun.kategori)).slice(0,4).map(urunKarti).join('')}</div></section>`;
    let beden = '';
    alan.querySelectorAll('[data-beden]').forEach(b => b.addEventListener('click', () => {
      beden = b.dataset.beden;
      alan.querySelectorAll('[data-beden]').forEach(x => x.setAttribute('aria-pressed', x ===
        b));
      document.getElementById('beden-hatasi').textContent = ''
    }));
    document.getElementById('sepete-ekle').addEventListener('click', () => {
      if (!beden) {
        document.getElementById('beden-hatasi').textContent = 'Lütfen bir beden seç.';
        alan.querySelector('[data-beden]').focus();
        return
      }
      const yeni = sepet.map(x => ({
        ...x
      }));
      const mevcut = yeni.find(x => x.id === id && x.beden === beden);
      if (mevcut && mevcut.adet >= 10) {
        bildir('Aynı ürün ve bedenden en fazla 10 adet ekleyebilirsin.');
        return
      }
      if (mevcut) mevcut.adet++;
      else yeni.push({
        id,
        beden,
        adet: 1
      });
      if (sepetKaydet(yeni)) bildir(urun.ad + ' (' + beden + ') sepetine eklendi.')
    });
  }
}

/* SEPET SAYFASI: Tablo + dinamik adet, silme ve kargo hesaplama. */
function sepetiGoster() {
  const alan = document.getElementById('sepet-icerigi');
  document.getElementById('sepet-baslik-adet').textContent = '(' + sepet.reduce((t, x) => t + x
    .adet, 0) + ' ürün)';
  if (!sepet.length) {
    alan.innerHTML =
      `<div class="empty">${ikon('bag')}<h2>Sepetin seni bekliyor.</h2><p>Kendine ait bir detay bulmakla başla.</p><a class="button" href="index.html">Koleksiyonu keşfet</a></div>`;
    return
  }
  const tutar = toplamHesapla(sepet);
  alan.innerHTML =
    `<div class="cart-layout"><div><div class="table-wrap"><table><caption class="sr-only">Sepetteki ürünler, bedenleri, birim fiyatları, adetleri ve toplam tutarları</caption><thead><tr><th scope="col">ÜRÜN</th><th scope="col">BİRİM FİYAT</th><th scope="col">ADET</th><th scope="col">TOPLAM</th><th scope="col"><span class="sr-only">Kaldır</span></th></tr></thead><tbody>${sepet.map((x,i)=>{const u=URUNLER.find(u=>u.id===x.id);return `<tr><td><a href="urun.html?id=${u.id}" class="cart-product">${resim(u)}<div>${u.ad}<small>Beden: ${x.beden} · ${u.renk}</small></div></a></td><td>${para(u.fiyat)}</td><td><div class="quantity"><button data-islem="azalt" data-sira="${i}" ${x.adet===1?'disabled':''} aria-label="${u.ad} adedini azalt">−</button><span>${x.adet}</span><button data-islem="artir" data-sira="${i}" ${x.adet===10?'disabled':''} aria-label="${u.ad} adedini artır">+</button></div></td><td>${para(u.fiyat*x.adet)}</td><td><button class="remove" data-islem="sil" data-sira="${i}" aria-label="${u.ad} ${x.beden} beden ürününü sepetten kaldır">×</button></td></tr>`}).join('')}</tbody></table></div><a class="continue-link" href="index.html#koleksiyon">Alışverişe devam et</a></div><aside class="summary"><h2>Sepet özeti</h2><div class="summary-row"><span>Ara toplam</span><span>${para(tutar.araToplam)}</span></div><div class="summary-row"><span>Kargo</span><span>${tutar.kargo?para(tutar.kargo):'Ücretsiz'}</span></div>${tutar.kargo?`<p class="demo-note">Ücretsiz kargo için ${para(2000-tutar.araToplam)} tutarında ürün daha ekleyebilirsin.</p>`:''}<div class="summary-row summary-total"><strong>Toplam</strong><strong>${para(tutar.toplam)}</strong></div><p class="demo-note">KDV dahildir. Fiyatlar okul projesi için örnektir; gerçek ödeme alınmaz.</p><a class="button dark wide" href="kayit.html?sepet=1">Siparişi tamamla</a></aside></div>`
}
if (sayfa === 'sepet') {
  sepetiGoster();
  document.getElementById('sepet-icerigi').addEventListener('click', e => {
    const b = e.target.closest('[data-islem]');
    if (!b) return;
    const sira = Number(b.dataset.sira);
    const yeni = sepet.map(x => ({
      ...x
    }));
    if (!yeni[sira]) return;
    const islem = b.dataset.islem;
    if (islem === 'sil') yeni.splice(sira, 1);
    else if (islem === 'artir' && yeni[sira].adet < 10) yeni[sira].adet++;
    else if (islem === 'azalt' && yeni[sira].adet > 1) yeni[sira].adet--;
    else return;
    if (sepetKaydet(yeni)) {
      sepetiGoster();
      bildir(islem === 'sil' ? 'Ürün sepetinden kaldırıldı.' : 'Sepetin güncellendi.');
      const hedef = document.querySelector(
        `[data-islem="${islem}"][data-sira="${sira}"]:not(:disabled)`);
      hedef?.focus()
    }
  })
}

/* KAYIT SAYFASI: Alan bazında doğrulama; kullanıcı girdileri HTML olarak basılmaz. */
function formDogrula(v) {
  const hatalar = {};
  if ((v.ad || '').trim().length < 2) hatalar.ad = 'Adın en az 2 karakter olmalı.';
  if ((v.soyad || '').trim().length < 2) hatalar.soyad = 'Soyadın en az 2 karakter olmalı.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((v.eposta || '').trim())) hatalar.eposta =
    'Geçerli bir e-posta adresi yaz.';
  if (!/^(?:\+?90)?0?5\d{9}$/.test((v.telefon || '').replace(/[\s()\-]/g, ''))) hatalar.telefon =
    'Türkiye cep telefonu yaz: 05xx xxx xx xx.';
  if ((v.sehir || '').trim().length < 2) hatalar.sehir = 'Şehir adını yaz.';
  if ((v.adres || '').trim().length < 10) hatalar.adres = 'Adresin en az 10 karakter olmalı.';
  if (!v.onay) hatalar.onay = 'Devam etmek için bu alanı onayla.';
  return hatalar
}
/* Sipariş onayı aynı form sayfasında gösterilir; dört sayfalık yapı korunur. */
function siparisOzeti(liste) {
  const temiz = sepetDogrula(liste);
  if (!temiz.length) return null;
  return {
    urunler: temiz.map(x => ({
      ...x,
      ad: URUNLER.find(u => u.id === x.id).ad
    })),
    ...toplamHesapla(temiz)
  };
}
if (sayfa === 'kayit') {
  const form = document.getElementById('kayit-formu');
  const siparisModu = parametreler.has('sepet');
  const ozet = document.getElementById('kayit-sepet-ozeti');
  if (siparisModu) {
    document.title = 'Siparişi Tamamla | Velora';
    document.querySelector('.form-card .page-title').textContent = 'Siparişi tamamla';
    document.querySelector('.form-card .page-intro').textContent =
      'Teslimat bilgilerini doldur ve örnek siparişini onayla.';
    document.querySelector('.consent span').textContent =
      'Bu işlemin bir okul projesi olduğunu, gerçek sipariş veya ödeme oluşturmadığını anladım. *';
    form.querySelector('button[type="submit"]').textContent = 'Örnek siparişi onayla';
    ozet.hidden = false;
    if (!sepet.length) {
      ozet.textContent = 'Sepetin boş. Sipariş oluşturmak için önce ürün eklemelisin.';
      form.hidden = true;
      const geri = document.createElement('a');
      geri.href = 'index.html';
      geri.className = 'button';
      geri.textContent = 'Koleksiyonu keşfet';
      ozet.append(document.createElement('br'), geri);
    } else {
      const t = toplamHesapla(sepet);
      ozet.textContent = sepet.map(x => {
          const u = URUNLER.find(u => u.id === x.id);
          return u.ad + ' / ' + x.beden + ' / ' + x.adet + ' adet';
        }).join(' · ') +
        ' | Ara toplam: ' + para(t.araToplam) + ' | Kargo: ' + (t.kargo ? para(t.kargo) :
          'Ücretsiz') + ' | Toplam: ' + para(t.toplam) + '. Gerçek ödeme alınmaz.';
    }
  }
  form.addEventListener('submit', e => {
    e.preventDefault();
    const degerler = Object.fromEntries(new FormData(form));
    const hatalar = formDogrula(degerler);
    form.querySelectorAll('[data-hata]').forEach(el => {
      const ad = el.dataset.hata;
      el.textContent = hatalar[ad] || '';
      form.elements[ad].setAttribute('aria-invalid', Boolean(hatalar[ad]));
    });
    const ilkHata = Object.keys(hatalar)[0];
    if (ilkHata) {
      form.elements[ilkHata].focus();
      return;
    }
    let siparis = null;
    if (siparisModu) {
      // Aynı tarayıcıdaki başka bir sekmede değişmiş olabilecek sepeti yeniden oku.
      const guncel = sepetDogrula(oku('velora-sepet', []));
      siparis = siparisOzeti(guncel);
      if (!siparis) {
        bildir('Sepetin boş. Önce bir ürün eklemelisin.');
        return;
      }
      if (!sepetKaydet([])) return;
    }
    const basari = document.getElementById('kayit-basarili');
    const baslik = document.createElement('h2');
    if (siparis) baslik.textContent = 'Örnek siparişin tamamlandı!';
    else baslik.append(document.createTextNode('Hoş geldin, '), kisiselMetin(degerler.ad
    .trim()), document.createTextNode('!'));
    const metin = document.createElement('p');
    if (siparis) metin.append(document.createTextNode('Teşekkürler, '), kisiselMetin(degerler.ad
      .trim()), document.createTextNode(
      '. Bu bir sipariş simülasyonudur; ödeme alınmadı ve gerçek gönderim oluşturulmadı. Sepetin temizlendi.'
      ));
    else metin.textContent =
      'Bilgilerin başarıyla doğrulandı. Bu bir okul projesidir; gerçek hesap oluşturulmaz. Kişisel bilgiler kaydedilmez ve sunucuya gönderilmez.';
    basari.replaceChildren(baslik, metin);
    if (siparis) {
      const numara = document.createElement('p');
      numara.textContent = 'Örnek sipariş no: VLR-' + Date.now().toString(36).toUpperCase();
      const liste = document.createElement('ul');
      siparis.urunler.forEach(u => {
        const li = document.createElement('li');
        li.textContent = u.ad + ' / ' + u.beden + ' / ' + u.adet + ' adet';
        liste.append(li);
      });
      const toplam = document.createElement('p');
      toplam.textContent = 'Ara toplam: ' + para(siparis.araToplam) + ' · Kargo: ' + para(
        siparis.kargo) + ' · Genel toplam: ' + para(siparis.toplam);
      const teslimat = document.createElement('p');
      teslimat.append(document.createTextNode('Örnek teslimat: '), kisiselMetin(degerler.ad
        .trim() + ' ' + degerler.soyad.trim() + ' — ' + degerler.adres.trim() + ' / ' +
        degerler.sehir.trim()));
      const not = document.createElement('p');
      not.textContent =
        'Bu onay yalnızca bu ekranda gösterilir. Kişisel bilgiler ve sipariş özeti kaydedilmez; sayfa yenilendiğinde onay kaybolur.';
      basari.append(numara, liste, toplam, teslimat, not);
      ozet.hidden = true;
    }
    const link = document.createElement('a');
    link.className = 'button';
    link.href = 'index.html';
    link.textContent = 'Koleksiyonu keşfet';
    basari.append(link);
    form.reset();
    form.hidden = true;
    basari.hidden = false;
    basari.tabIndex = -1;
    basari.focus();
  });
}

// Kullanıcının adı ve adresi çeviri işlemine dahil edilmez.
function kisiselMetin(metin) {
  const el = document.createElement('span');
  el.dataset.i18nIgnore = '';
  el.textContent = metin;
  return el
}
