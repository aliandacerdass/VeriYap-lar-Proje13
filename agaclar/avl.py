"""AVL ağacı. Sorumlu: Üye 2.

Her düğümde |yukseklik(sol) - yukseklik(sag)| <= 1 korunur.
Derinlik en fazla ~1.44·log2(n) olduğundan özyineleme burada güvenlidir.
"""

from ortak.arayuz import Dugum, SiralamaAgaci, anahtar, boyut, yukseklik


class AVL(SiralamaAgaci):
    ad = "AVL"

    # ---------------- yardımcılar ----------------
    def _guncelle(self, d):
        """TODO: d.yukseklik ve d.boyut'u çocuklarından yeniden hesapla."""
        raise NotImplementedError

    def _denge(self, d):
        """TODO: yukseklik(d.sol) - yukseklik(d.sag)."""
        raise NotImplementedError

    def _sag_dondur(self, d):
        """TODO: sağa rotasyon (sol-sol durumu). Yeni alt ağaç kökünü döndür.

        Önce aşağıda kalan düğümü (d), sonra yeni kökü _guncelle et.
        self.sayac["rotasyon"] += 1
        """
        raise NotImplementedError

    def _sol_dondur(self, d):
        """TODO: sola rotasyon (sağ-sağ durumu). Ayna görüntüsü."""
        raise NotImplementedError

    def _dengele(self, d):
        """TODO: d'yi güncelle; denge > 1 veya < -1 ise 4 durumdan birini uygula.

        sol-sol → sağa; sol-sağ → önce sol çocuğu sola, sonra d'yi sağa;
        sağ-sağ → sola; sağ-sol → önce sağ çocuğu sağa, sonra d'yi sola.
        Alt ağacın (belki yeni) kökünü döndür.
        """
        raise NotImplementedError

    # ---------------- işlemler ----------------
    def ekle(self, puan, oyuncu):
        """TODO (Üye 2): özyinelemeli _ekle(d, hedef, puan, oyuncu) yaz.

        Her düğümde self._karsilastir çağır (0 → ValueError), uygun tarafa
        in, dönüşte self._dengele(d) döndür. Sonunda self.adet += 1.
        """
        raise NotImplementedError

    def sil(self, puan, oyuncu):
        """TODO (Üye 2): BST silmesi + dönüş yolunda her düğümde _dengele.

        Yoksa KeyError. İki çocuklu durumda ardılı silerken de dengele.
        """
        raise NotImplementedError
