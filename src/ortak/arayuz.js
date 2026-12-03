/**
 * Ortak arayüz: BST ve AVL bu dosyadaki sınıftan türetilir.
 *
 * BU DOSYADAKİ İMZALAR İLK TOPLANTIDAN SONRA DONAR.
 * Değiştirmek gerekirse önce grupta konuşulur; testler, tablo, arayüz ve
 * deney kodu bu isimlere göre yazılır.
 *
 * Sözleşme (herkes buna uyar):
 *  - Oyuncu kimliği (oyuncu) bir tam sayıdır.
 *  - Sıralama: yüksek puan önde; eşit puanda küçük oyuncu numarası önde.
 *    Ağaçta "sol" = daha iyi sıra. Karşılaştırma: sirayaGore(...).
 *  - Listeler {puan, oyuncu} nesneleri döndürür, liderden sonuncuya.
 *  - Sıra 1'den başlar: sira(...) === 1 lider demektir.
 *  - Karşılaştırma sayacı: arama/ekleme/silme yolunda ziyaret edilen HER
 *    düğüm için tam bir kez this._karsilastir(...) çağrılır. Bu çağrı aynı
 *    zamanda düğümü this.iz'e ekler; arayüz bu yolu ekranda vurgular.
 *  - Rotasyon sayacı: her tekli rotasyon 1 sayılır (çift rotasyon = 2).
 *  - Hatalar aşağıdaki hata sınıflarıyla atılır.
 */

export class Dugum {
  constructor(puan, oyuncu) {
    this.puan = puan;
    this.oyuncu = oyuncu;
    this.sol = null;
    this.sag = null;
    this.yukseklik = 1; // yalnız AVL kullanır (yaprak = 1)
    this.boyut = 1; // bu düğümün alt ağacındaki düğüm sayısı
  }
}

export const boyut = (d) => (d ? d.boyut : 0);
export const yukseklik = (d) => (d ? d.yukseklik : 0);

/** a, b'den önce mi sıralanır? -1: a önde, 1: b önde, 0: aynı kayıt. */
export function sirayaGore(puanA, oyuncuA, puanB, oyuncuB) {
  if (puanA !== puanB) return puanA > puanB ? -1 : 1;
  if (oyuncuA !== oyuncuB) return oyuncuA < oyuncuB ? -1 : 1;
  return 0;
}

export class ZatenVarHatasi extends Error {}
export class BulunamadiHatasi extends Error {}
export class GecersizSiraHatasi extends Error {}
export class YazilmadiHatasi extends Error {
  constructor(neresi) {
    super(`${neresi} henüz yazılmadı`);
  }
}

export class SiralamaAgaci {
  static ad = 'soyut';

  constructor() {
    this.kok = null;
    this.adet = 0;
    this.sayac = { karsilastirma: 0, rotasyon: 0 };
    this.iz = []; // son işlemde ziyaret edilen düğümler (görselleştirme)
    this.olaylar = []; // son işlemdeki rotasyonlar vb. (görselleştirme)
  }

  get ad() {
    return this.constructor.ad;
  }

  sayaciSifirla() {
    this.sayac.karsilastirma = 0;
    this.sayac.rotasyon = 0;
  }

  /** Her işlemden önce arayüz çağırır. */
  iziTemizle() {
    this.iz = [];
    this.olaylar = [];
  }

  /**
   * Aranan kaydı d düğümüyle karşılaştırır, sayacı artırır, d'yi ize ekler.
   * Dönüş: -1 → sola git, 1 → sağa git, 0 → bulundu.
   */
  _karsilastir(puan, oyuncu, d) {
    this.sayac.karsilastirma++;
    this.iz.push(d);
    return sirayaGore(puan, oyuncu, d.puan, d.oyuncu);
  }

  /** Rotasyon gibi olayları arayüzün günlüğüne yazar. */
  _olay(metin) {
    this.olaylar.push(metin);
  }

  /** Kökten en derin yaprağa düğüm sayısı (boş ağaç = 0). İteratif. */
  yukseklik() {
    if (!this.kok) return 0;
    let en = 0;
    const yigin = [[this.kok, 1]];
    while (yigin.length) {
      const [d, h] = yigin.pop();
      if (h > en) en = h;
      if (d.sol) yigin.push([d.sol, h + 1]);
      if (d.sag) yigin.push([d.sag, h + 1]);
    }
    return en;
  }

  // ---------------------------------------------------------------
  // Alt sınıfların yazacağı işlemler (BST: Üye 1, AVL: Üye 2)
  // ---------------------------------------------------------------

  /** Yeni kayıt ekler. Aynı (puan, oyuncu) varsa ZatenVarHatasi. */
  ekle(puan, oyuncu) {
    throw new YazilmadiHatasi(`${this.ad}.ekle`);
  }

  /** Kaydı siler. Yoksa BulunamadiHatasi. */
  sil(puan, oyuncu) {
    throw new YazilmadiHatasi(`${this.ad}.sil`);
  }

  // ---------------------------------------------------------------
  // Ortak sorgular — Üye 1 yazar, iki ağaç da kullanır.
  // Hepsi DÖNGÜYLE yazılmalı: artan veride BST derinliği n olur.
  // ---------------------------------------------------------------

  /**
   * "Sıram kaçıncı?" — 1 tabanlı sıra. Yoksa BulunamadiHatasi.
   * TODO (Üye 1): kökten in; sağa geçtiğin her düğümde
   * boyut(d.sol) + 1 kadar "önümdeki" sayısını artır. O(yükseklik).
   */
  sira(puan, oyuncu) {
    throw new YazilmadiHatasi(`${this.ad}.sira`);
  }

  /**
   * k. sıradaki kayıt (1 tabanlı) → {puan, oyuncu}.
   * k < 1 veya k > adet ise GecersizSiraHatasi.
   * TODO (Üye 1): boyut alanlarıyla kökten in. O(yükseklik).
   */
  kinci(k) {
    throw new YazilmadiHatasi(`${this.ad}.kinci`);
  }

  /**
   * Puanı x ile y arasında (ikisi dahil) olanlar, liderden başlayarak.
   * TODO (Üye 1): yığınla in-order gezinti; aralık dışındaki alt ağaçlara
   * hiç girme (budama). O(yükseklik + m).
   */
  aralik(x, y) {
    throw new YazilmadiHatasi(`${this.ad}.aralik`);
  }

  /**
   * İlk k kayıt (k > adet ise hepsi), liderden başlayarak.
   * TODO (Üye 1): yığınla in-order, k elemanda dur. O(yükseklik + k).
   */
  ilkK(k = 10) {
    throw new YazilmadiHatasi(`${this.ad}.ilkK`);
  }

  /** Tüm kayıtlar, liderden sonuncuya. TODO (Üye 1): yığınla in-order. */
  sirali() {
    throw new YazilmadiHatasi(`${this.ad}.sirali`);
  }
}
