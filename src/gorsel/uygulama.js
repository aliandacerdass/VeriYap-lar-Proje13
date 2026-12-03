/**
 * Simülasyon arayüzü: düğmeleri veri yapılarına bağlar ve durumu çizer.
 * Her işlem BST, AVL ve sıralı dizi üzerinde aynı anda yapılır.
 * Grafikler: Üye 4 (grafikCiz). Gerisi hazır; isteyen geliştirir.
 */
import { BST } from '../agaclar/bst.js';
import { AVL } from '../agaclar/avl.js';
import { SiraliDizi } from '../alternatif/siraliDizi.js';
import { SiralamaTablosu } from '../tablo.js';
import {
  BulunamadiHatasi, GecersizSiraHatasi, YazilmadiHatasi, ZatenVarHatasi, sirayaGore,
} from '../ortak/arayuz.js';
import { artanPuanlar, rastgelePuanlar } from '../deney/veri.js';
import { ALANLAR, csvYap, tumDeney } from '../deney/olcum.js';
import { agacCiz, hucreCiz } from './cizim.js';

const $ = (id) => document.getElementById(id);
const sayi = (n) => n.toLocaleString('tr-TR');
const kacis = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

let tablolar;
let vurgu = null; // {puan, oyuncu} — kırmızı gösterilecek kayıt

function sifirla() {
  tablolar = [new BST(), new AVL(), new SiraliDizi()].map((y) => new SiralamaTablosu(y));
  vurgu = null;
}

function hataMetni(h) {
  if (h instanceof YazilmadiHatasi) return h.message;
  if (h instanceof BulunamadiHatasi) return 'böyle bir oyuncu yok';
  if (h instanceof ZatenVarHatasi) return 'kayıt zaten var';
  if (h instanceof GecersizSiraHatasi) return 'geçersiz sıra';
  console.error(h);
  return `beklenmeyen hata: ${h.message}`;
}

/** fn(tablo) her yapıda çalışır; her biri için {deger | hata, maliyet} döner. */
function uygula(fn) {
  return tablolar.map((t) => {
    const y = t.yapi;
    y.iziTemizle();
    const k0 = y.sayac.karsilastirma;
    const kay0 = y.sayac.kaydirma ?? 0;
    const rot0 = y.sayac.rotasyon ?? 0;
    const sonuc = { ad: y.ad, tablo: t };
    try {
      sonuc.deger = fn(t);
    } catch (h) {
      sonuc.hata = h;
    }
    sonuc.maliyet = y.sayac.karsilastirma - k0;
    sonuc.kaydirma = (y.sayac.kaydirma ?? 0) - kay0;
    sonuc.rotasyon = (y.sayac.rotasyon ?? 0) - rot0;
    return sonuc;
  });
}

function gunlukYaz(baslik, sonuclar) {
  const li = document.createElement('li');
  const parcalar = sonuclar.map((s) => {
    if (s.hata) return `<span class="hata">${kacis(s.ad)}: ${kacis(hataMetni(s.hata))}</span>`;
    const olaylar = s.toplu ? [] : s.tablo.yapi.olaylar;
    let rot = olaylar.length ? ` (${kacis(olaylar.join(', '))})` : '';
    if (s.toplu && s.rotasyon) rot = ` (${sayi(s.rotasyon)} rotasyon)`;
    return `${kacis(s.ad)} ${sayi(s.maliyet)} karş.${rot}`;
  });
  li.innerHTML = `<b>${kacis(baslik)}</b>: ${parcalar.join(' · ')}`;
  $('gunluk').prepend(li);
}

/** Karşılaştırma saymadan düğümü bulur (yalnız vurgulamak için). */
function dugumBul(kok, kayit) {
  let d = kok;
  while (d && kayit) {
    const c = sirayaGore(kayit.puan, kayit.oyuncu, d.puan, d.oyuncu);
    if (c === 0) return d;
    d = c < 0 ? d.sol : d.sag;
  }
  return null;
}

function ciz(sonuclar = []) {
  for (const t of tablolar) {
    const y = t.yapi;
    const panel = document.querySelector(`[data-yapi="${y.ad}"]`);
    const son = sonuclar.find((s) => s.tablo === t);
    const alan = (a, v) => {
      const el = panel.querySelector(`[data-alan="${a}"]`);
      if (el) el.textContent = sayi(v);
    };
    alan('yukseklik', y.yukseklik());
    alan('son', son ? son.maliyet : 0);
    alan('toplam', y.sayac.karsilastirma);
    alan('rotasyon', y.sayac.rotasyon ?? 0);
    alan('kaydirma', son ? son.kaydirma : 0);
    const svg = panel.querySelector('svg');
    if (svg) {
      agacCiz(svg, y.kok, { iz: new Set(y.iz), bulunan: dugumBul(y.kok, vurgu), adet: y.adet });
    } else {
      const ilk = y.dizi.slice(0, 60).map((e, i) => ({
        ust: e.puan,
        alt: `${i + 1}. · #${e.oyuncu}`,
        iz: vurgu && e.oyuncu === vurgu.oyuncu && e.puan === vurgu.puan,
      }));
      if (y.dizi.length > 60) ilk.push({ ust: '…', alt: `+${sayi(y.dizi.length - 60)}` });
      hucreCiz($('diziGorunum'), ilk, 'Dizi boş.');
    }
  }
}

function sonucGoster(html) {
  $('sonuc').classList.remove('bos');
  $('sonuc').innerHTML = html;
}

function listeHtml(liste) {
  if (!liste.length) return '<p class="bos">Kayıt yok.</p>';
  return `<ol>${liste.map((e) => `<li>oyuncu ${kacis(e.oyuncu)} · <b>${kacis(e.puan)}</b></li>`).join('')}</ol>`;
}

/** Yapılar aynı cevabı vermeli; ilk başarılı cevabı gösterir, farklıysa uyarır. */
function ortakCevap(sonuclar, bicim) {
  const iyi = sonuclar.filter((s) => !s.hata);
  if (!iyi.length) return `<p class="hata">${kacis(hataMetni(sonuclar[0].hata))}</p>`;
  const json = new Set(iyi.map((s) => JSON.stringify(s.deger)));
  const uyari = json.size > 1 ? '<p class="hata">Uyarı: yapılar farklı sonuç verdi!</p>' : '';
  return uyari + bicim(iyi[0].deger) + `<p class="ince">Kaynak: ${kacis(iyi.map((s) => s.ad).join(', '))}</p>`;
}

const oyuncuNo = () => Number($('oyuncu').value);
const puanDegeri = () => Number($('puan').value);

function isle(baslik, fn, sonrasi) {
  const sonuclar = uygula(fn);
  gunlukYaz(baslik, sonuclar);
  if (sonrasi) sonrasi(sonuclar);
  ciz(sonuclar);
  return sonuclar;
}

function topluEkle(baslik, kayitlar) {
  let toplam = null;
  for (const k of kayitlar) {
    const s = uygula((t) => t.puanGuncelle(k.oyuncu, k.puan));
    toplam ??= s.map((x) => ({ ...x, maliyet: 0, rotasyon: 0, toplu: true }));
    s.forEach((x, i) => {
      toplam[i].maliyet += x.maliyet;
      toplam[i].rotasyon += x.rotasyon;
      if (x.hata) toplam[i].hata = x.hata;
    });
  }
  vurgu = null;
  gunlukYaz(baslik, toplam);
  ciz(toplam);
}

function sonrakiOyuncu() {
  let enNo = 0;
  let enPuan = 0;
  for (const [o, p] of tablolar[0].puanlar) {
    enNo = Math.max(enNo, o);
    enPuan = Math.max(enPuan, p);
  }
  return { oyuncu: enNo + 1, puan: enPuan + 10 };
}

function baglan() {
  $('kontrol').addEventListener('submit', (e) => {
    e.preventDefault();
    const o = oyuncuNo();
    const p = puanDegeri();
    vurgu = { puan: p, oyuncu: o };
    isle(`oyuncu ${o} → ${p} puan`, (t) => t.puanGuncelle(o, p));
  });
  $('btnSira').addEventListener('click', () => {
    const o = oyuncuNo();
    isle(`oyuncu ${o} kaçıncı?`, (t) => t.sira(o), (s) => {
      const p = tablolar[0].puanlar.get(o);
      vurgu = p === undefined ? null : { puan: p, oyuncu: o };
      sonucGoster(ortakCevap(s, (sira) => `<p>Oyuncu ${kacis(o)}: <b>${kacis(sira)}.</b> sırada</p>`));
    });
  });
  $('btnSil').addEventListener('click', () => {
    const o = oyuncuNo();
    vurgu = null;
    isle(`oyuncu ${o} silindi`, (t) => t.oyuncuSil(o));
  });
  $('btnAralik').addEventListener('click', () => {
    const x = Number($('x').value);
    const y = Number($('y').value);
    isle(`puanı ${x}–${y} arası`, (t) => t.aralik(x, y), (s) => sonucGoster(ortakCevap(s, listeHtml)));
  });
  $('btnIlk10').addEventListener('click', () => {
    isle('ilk 10 (ağaç)', (t) => t.ilk10('agac'), (s) => sonucGoster(ortakCevap(s, listeHtml)));
  });
  $('btnIlk10Heap').addEventListener('click', () => {
    const s = uygula((t) => t.ilk10('heap'));
    const t0 = tablolar[0];
    const heapDizi = t0.sonHeap?.elemanlar() ?? [];
    hucreCiz(
      $('heapGorunum'),
      heapDizi.map((e, i) => ({ ust: e.puan, alt: `[${i}] #${e.oyuncu}`, iz: i === 0 })),
      s[0].hata ? hataMetni(s[0].hata) : 'Heap boş.',
    );
    sonucGoster(ortakCevap(s, listeHtml));
    gunlukYaz('ilk 10 (heap)', s.slice(0, 1).map((x) => ({ ...x, ad: 'Heap', maliyet: t0.sonHeap?.karsilastirma ?? 0 })));
  });
  $('btnBirArtan').addEventListener('click', () => {
    const k = sonrakiOyuncu();
    vurgu = k;
    isle(`oyuncu ${k.oyuncu} → ${k.puan} puan`, (t) => t.puanGuncelle(k.oyuncu, k.puan));
  });
  $('btnArtan').addEventListener('click', () => {
    sifirla();
    topluEkle('15 artan puanlı oyuncu', artanPuanlar(15));
  });
  $('btnRastgele').addEventListener('click', () => {
    sifirla();
    topluEkle('15 rastgele puanlı oyuncu', rastgelePuanlar(15, Date.now() % 100000));
  });
  $('btnTemizle').addEventListener('click', () => {
    sifirla();
    $('gunluk').innerHTML = '';
    $('sonuc').textContent = 'Bir işlem yapın.';
    $('sonuc').classList.add('bos');
    hucreCiz($('heapGorunum'), [], '“İlk 10 (heap)” ile dolar.');
    ciz();
  });

  const sekme = (sim) => {
    $('simulasyon').hidden = !sim;
    $('deney').hidden = sim;
    $('sekmeSim').setAttribute('aria-selected', sim);
    $('sekmeDeney').setAttribute('aria-selected', !sim);
    if (sim) ciz();
  };
  $('sekmeSim').addEventListener('click', () => sekme(true));
  $('sekmeDeney').addEventListener('click', () => sekme(false));
  $('btnDeney').addEventListener('click', deneyCalistir);

  const gozlemci = new ResizeObserver(() => ciz());
  document.querySelectorAll('.cizim').forEach((c) => gozlemci.observe(c));
}

// ------------------------------------------------------------------
// Deney sekmesi
// ------------------------------------------------------------------

/**
 * TODO (Üye 4): satirlar'dan en az iki grafik çiz ve kap'a ekle:
 *  1. n – yükseklik (artan veri; BST ve AVL, kesikli log2(n) çizgisi)
 *  2. n – ekleme karşılaştırması (log ölçek; BST, AVL, sıralı dizi)
 * Kendi SVG'nizi yazabilir ya da Chart.js'i CDN'den ekleyebilirsiniz.
 */
function grafikCiz(satirlar, kap) {
  throw new YazilmadiHatasi('grafikCiz');
}

function deneyCalistir() {
  $('deneyDurum').textContent = 'Çalışıyor… (BST 10.000 artan kayıtta birkaç saniye sürebilir)';
  $('btnDeney').disabled = true;
  setTimeout(() => {
    try {
      const satirlar = tumDeney();
      $('deneyTablo').innerHTML =
        `<thead><tr>${ALANLAR.map((a) => `<th>${kacis(a)}</th>`).join('')}</tr></thead><tbody>` +
        satirlar.map((s) => `<tr>${ALANLAR.map((a) => `<td>${kacis(typeof s[a] === 'number' ? sayi(s[a]) : s[a] ?? '—')}</td>`).join('')}</tr>`).join('') +
        '</tbody>';
      $('deneyDurum').textContent = `${satirlar.length} ölçüm tamam.`;
      window.sonDeneyCsv = csvYap(satirlar);
      try {
        grafikCiz(satirlar, $('grafikler'));
      } catch (h) {
        $('grafikler').innerHTML = `<p class="ince">Grafikler: ${kacis(hataMetni(h))}</p>`;
      }
    } catch (h) {
      $('deneyDurum').innerHTML = `<span class="hata">${kacis(hataMetni(h))}</span>`;
    } finally {
      $('btnDeney').disabled = false;
    }
  }, 30);
}

sifirla();
baglan();
ciz();
