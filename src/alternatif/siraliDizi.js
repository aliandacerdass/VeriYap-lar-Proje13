/**
 * Alternatif veri yapısı: sıralı dizi. Sorumlu: Üye 4.
 *
 * Ortak şart 3 ("en az bir problem için alternatif bir veri yapısı denenir
 * ve seçim ölçümle savunulur") için: sıra sorgusu ikili aramayla O(log n),
 * k. oyuncu O(1) — ama her ekleme/silme elemanları kaydırdığı için O(n).
 * Deneyde AVL ile karşılaştırılır: "çok güncelleme varsa AVL, neredeyse hiç
 * güncelleme yoksa sıralı dizi" sonucunu ölçümle gösterin.
 *
 * Ağaçlarla AYNI metot isimlerini kullanır, böylece tablo ve deney kodu
 * ikisiyle de çalışır.
 */
import {
  BulunamadiHatasi,
  GecersizSiraHatasi,
  YazilmadiHatasi,
  sirayaGore,
} from '../ortak/arayuz.js';

export class SiraliDizi {
  static ad = 'Sıralı dizi';

  constructor() {
    this.dizi = []; // {puan, oyuncu}, liderden sonuncuya
    this.sayac = { karsilastirma: 0, kaydirma: 0 };
    this.iz = [];
    this.olaylar = [];
  }

  get ad() {
    return this.constructor.ad;
  }

  get adet() {
    return this.dizi.length;
  }

  sayaciSifirla() {
    this.sayac.karsilastirma = 0;
    this.sayac.kaydirma = 0;
  }

  iziTemizle() {
    this.iz = [];
    this.olaylar = [];
  }

  yukseklik() {
    return 0; // ağaç değil
  }

  /**
   * TODO (Üye 4): sirayaGore ile ikili arama; eklenecek konumu döndür.
   * Her karşılaştırmada this.sayac.karsilastirma++.
   */
  _konum(puan, oyuncu) {
    throw new YazilmadiHatasi('SiraliDizi._konum');
  }

  /** TODO: _konum + splice. Kayan eleman sayısını (adet - konum) sayaca ekle. */
  ekle(puan, oyuncu) {
    throw new YazilmadiHatasi('SiraliDizi.ekle');
  }

  /** TODO: _konum ile bul, yoksa BulunamadiHatasi; splice + kaydırma sayacı. */
  sil(puan, oyuncu) {
    throw new YazilmadiHatasi('SiraliDizi.sil');
  }

  /** TODO: _konum + 1. Yoksa BulunamadiHatasi. */
  sira(puan, oyuncu) {
    throw new YazilmadiHatasi('SiraliDizi.sira');
  }

  /** TODO: this.dizi[k - 1]; geçersiz k → GecersizSiraHatasi. */
  kinci(k) {
    throw new YazilmadiHatasi('SiraliDizi.kinci');
  }

  /** TODO: iki ikili arama ile başlangıç/bitiş, sonra slice. */
  aralik(x, y) {
    throw new YazilmadiHatasi('SiraliDizi.aralik');
  }

  ilkK(k = 10) {
    throw new YazilmadiHatasi('SiraliDizi.ilkK');
  }

  sirali() {
    throw new YazilmadiHatasi('SiraliDizi.sirali');
  }
}
