/**
 * Dizi tabanlı ikili min-heap ve heap ile "ilk k". Sorumlu: Üye 3.
 *
 * Dizi düzeni: i. elemanın çocukları 2i+1 ve 2i+2, ebeveyni (i-1)>>1.
 * Değişmez: her i için dizi[ebeveyn(i)], dizi[i]'den önce gelir.
 */
import { YazilmadiHatasi } from '../ortak/arayuz.js';

export class BosHeapHatasi extends Error {}

export class MinHeap {
  /**
   * @param {(a, b) => boolean} once a, b'den önce (tepeye daha yakın) mı?
   *   Verilmezse a < b. Örnek max-heap: new MinHeap((a, b) => a > b)
   */
  constructor(once = (a, b) => a < b) {
    this._dizi = [];
    this._once = once;
    this.karsilastirma = 0; // deney için
  }

  get length() {
    return this._dizi.length;
  }

  /** Görselleştirme için dizinin kopyası. */
  elemanlar() {
    return this._dizi.slice();
  }

  /** dizi[i], dizi[j]'den önce mi gelmeli? (sayacı artırır) */
  _kucuk(i, j) {
    this.karsilastirma++;
    return this._once(this._dizi[i], this._dizi[j]);
  }

  /** En öndeki eleman (silmeden). Boşsa BosHeapHatasi. TODO (Üye 3) */
  tepe() {
    throw new YazilmadiHatasi('MinHeap.tepe');
  }

  /** Sona ekle, _yukariTasi. O(log n). TODO (Üye 3) */
  ekle(eleman) {
    throw new YazilmadiHatasi('MinHeap.ekle');
  }

  /**
   * En öndekini çıkar ve döndür: son elemanı köke koy, _asagiTasi.
   * Boşsa BosHeapHatasi. O(log n). TODO (Üye 3)
   */
  cikar() {
    throw new YazilmadiHatasi('MinHeap.cikar');
  }

  /**
   * Tepeyi eleman ile değiştirir (tek _asagiTasi), eski tepeyi döndürür.
   * İlk-k için işe yarar. Boşsa BosHeapHatasi. TODO (Üye 3)
   */
  degistir(eleman) {
    throw new YazilmadiHatasi('MinHeap.degistir');
  }

  _yukariTasi(i) {
    throw new YazilmadiHatasi('MinHeap._yukariTasi');
  }

  _asagiTasi(i) {
    throw new YazilmadiHatasi('MinHeap._asagiTasi');
  }
}

/**
 * kayitlar: {puan, oyuncu} dizisi ya da iterable. En iyi k tanesini
 * liderden başlayarak döndürür. Son kullanılan heap'i de döndürür ki
 * arayüz dizisini çizebilsin: { liste, heap }.
 *
 * TODO (Üye 3): k elemanlık MinHeap tut; tepede "en kötü" aday olsun.
 * "Kötü" = düşük puan; eşit puanda büyük oyuncu numarası. Yani
 * once(a, b) = a.puan < b.puan || (a.puan === b.puan && a.oyuncu > b.oyuncu)
 * Yeni kayıt tepeden iyiyse degistir(). Sonda heap'in kopyasını boşaltıp
 * ters çevir. Maliyet O(n log k).
 */
export function ilkKHeap(kayitlar, k = 10) {
  throw new YazilmadiHatasi('ilkKHeap');
}
