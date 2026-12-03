/**
 * Canlı sıralama tablosu. Sorumlu: Üye 3.
 *
 * Bir sıralama yapısını (BST, AVL ya da SiraliDizi) ve oyuncu → puan
 * eşlemesini birlikte tutar. Arayüz ve testler bu sınıfı kullanır.
 */
import { YazilmadiHatasi } from './ortak/arayuz.js';
import { ilkKHeap } from './heap/minHeap.js';

export class SiralamaTablosu {
  constructor(yapi) {
    this.yapi = yapi;
    this.puanlar = new Map(); // oyuncu -> güncel puan
    this.sonHeap = null; // son ilk10('heap') çağrısının heap'i (görselleştirme)
  }

  /** Oyuncu yoksa ekler; varsa eski kaydı silip yenisini ekler. TODO (Üye 3) */
  puanGuncelle(oyuncu, yeniPuan) {
    throw new YazilmadiHatasi('SiralamaTablosu.puanGuncelle');
  }

  /** Oyuncuyu tablodan ve yapıdan çıkarır. Yoksa BulunamadiHatasi. TODO (Üye 3) */
  oyuncuSil(oyuncu) {
    throw new YazilmadiHatasi('SiralamaTablosu.oyuncuSil');
  }

  /** Oyuncunun sırası (1 = lider). Yoksa BulunamadiHatasi. TODO (Üye 3) */
  sira(oyuncu) {
    throw new YazilmadiHatasi('SiralamaTablosu.sira');
  }

  /**
   * yontem 'agac' → this.yapi.ilkK(10);
   * yontem 'heap' → ilkKHeap ile this.puanlar üzerinden (heap'i this.sonHeap'e
   * sakla). İkisi aynı listeyi vermeli. TODO (Üye 3)
   */
  ilk10(yontem = 'agac') {
    throw new YazilmadiHatasi('SiralamaTablosu.ilk10');
  }

  /** Puanı x..y arasındakiler. TODO (Üye 3) */
  aralik(x, y) {
    throw new YazilmadiHatasi('SiralamaTablosu.aralik');
  }
}
