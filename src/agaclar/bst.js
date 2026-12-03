/**
 * Dengesiz ikili arama ağacı. Sorumlu: Üye 1.
 *
 * Artan puanlı veride bu ağaç zincire döner (yükseklik = n). Deneyin
 * göstermek istediği şey budur; düzeltmeye çalışmayın.
 */
import {
  BulunamadiHatasi,
  Dugum,
  SiralamaAgaci,
  YazilmadiHatasi,
  ZatenVarHatasi,
} from '../ortak/arayuz.js';

export class BST extends SiralamaAgaci {
  static ad = 'BST';

  /**
   * TODO (Üye 1) — DÖNGÜYLE yazın, özyinelemeyle değil.
   * 1. Kök boşsa yeni düğüm kök olur.
   * 2. Değilse kökten in: her düğümde this._karsilastir(puan, oyuncu, d)
   *    (-1 sola, 1 sağa, 0 → zaten var → throw new ZatenVarHatasi()).
   * 3. Boş yeri bulunca yeni Dugum'u bağla.
   * 4. Yol üzerindeki her düğümün boyut'unu 1 artır. Önce yerin boş
   *    olduğundan emin ol; yoksa hata durumunda boyutlar bozulur (yolu bir
   *    dizide tutup sonda artırmak kolay bir çözüm).
   * 5. this.adet++
   */
  ekle(puan, oyuncu) {
    throw new YazilmadiHatasi('BST.ekle');
  }

  /**
   * TODO (Üye 1) — DÖNGÜYLE yazın.
   * Üç durum: yaprak, tek çocuklu, iki çocuklu (sağ alt ağacın en küçüğü,
   * yani in-order ardılı ile yer değiştir). Silinen düğüme giden yoldaki
   * herkesin boyut'u 1 azalır. Yoksa BulunamadiHatasi. this.adet--.
   */
  sil(puan, oyuncu) {
    throw new YazilmadiHatasi('BST.sil');
  }
}
