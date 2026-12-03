/**
 * AVL ağacı. Sorumlu: Üye 2.
 *
 * Değişmez (invariant): her düğümde |yukseklik(sol) - yukseklik(sag)| <= 1.
 * Derinlik en fazla ~1.44·log2(n) olduğundan özyineleme burada güvenlidir.
 */
import {
  BulunamadiHatasi,
  Dugum,
  SiralamaAgaci,
  YazilmadiHatasi,
  ZatenVarHatasi,
  boyut,
  yukseklik,
} from '../ortak/arayuz.js';

export class AVL extends SiralamaAgaci {
  static ad = 'AVL';

  // ---------------- yardımcılar ----------------

  /** TODO: d.yukseklik ve d.boyut'u çocuklarından yeniden hesapla. */
  _guncelle(d) {
    throw new YazilmadiHatasi('AVL._guncelle');
  }

  /** TODO: yukseklik(d.sol) - yukseklik(d.sag). */
  _denge(d) {
    throw new YazilmadiHatasi('AVL._denge');
  }

  /**
   * TODO: sağa rotasyon (sol-sol durumu). Yeni alt ağaç kökünü döndür.
   * Önce aşağıda kalan düğümü (d), sonra yeni kökü _guncelle et.
   * this.sayac.rotasyon++ ve this._olay(`sağa rotasyon: oyuncu ${d.oyuncu}`)
   */
  _sagaDondur(d) {
    throw new YazilmadiHatasi('AVL._sagaDondur');
  }

  /** TODO: sola rotasyon (sağ-sağ durumu). Ayna görüntüsü. */
  _solaDondur(d) {
    throw new YazilmadiHatasi('AVL._solaDondur');
  }

  /**
   * TODO: d'yi güncelle; denge > 1 veya < -1 ise 4 durumdan birini uygula:
   * sol-sol → sağa; sol-sağ → önce sol çocuğu sola, sonra d'yi sağa;
   * sağ-sağ → sola; sağ-sol → önce sağ çocuğu sağa, sonra d'yi sola.
   * Alt ağacın (belki yeni) kökünü döndür.
   */
  _dengele(d) {
    throw new YazilmadiHatasi('AVL._dengele');
  }

  // ---------------- işlemler ----------------

  /**
   * TODO (Üye 2): özyinelemeli bir iç fonksiyon yaz.
   * Her düğümde this._karsilastir çağır (0 → ZatenVarHatasi), uygun tarafa
   * in, dönüşte this._dengele(d) döndür. Sonunda this.adet++.
   */
  ekle(puan, oyuncu) {
    throw new YazilmadiHatasi('AVL.ekle');
  }

  /**
   * TODO (Üye 2): BST silmesi + dönüş yolunda her düğümde _dengele.
   * Yoksa BulunamadiHatasi. İki çocuklu durumda ardılı silerken de dengele.
   */
  sil(puan, oyuncu) {
    throw new YazilmadiHatasi('AVL.sil');
  }
}
