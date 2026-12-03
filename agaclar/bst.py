"""Dengesiz ikili arama ağacı. Sorumlu: Üye 1.

Artan puanlı veride bu ağaç zincire döner (yükseklik = n). Bu, deneyin
göstermek istediği şeydir; düzeltmeye çalışmayın.
"""

from ortak.arayuz import Dugum, SiralamaAgaci, anahtar


class BST(SiralamaAgaci):
    ad = "BST"

    def ekle(self, puan, oyuncu):
        """TODO (Üye 1) — DÖNGÜYLE yazın, özyinelemeyle değil.

        1. Kök boşsa yeni düğüm kök olur.
        2. Değilse kökten in: her düğümde self._karsilastir(hedef, d) çağır
           (-1 sola, 1 sağa, 0 → zaten var → ValueError).
        3. Boş yeri bulunca yeni Dugum'u bağla.
        4. Yol üzerindeki her düğümün boyut'unu 1 artır. Dikkat: önce yerin
           boş olduğundan emin ol, yoksa ValueError durumunda boyutlar bozulur
           (yolu bir listede tutup sonunda artırmak kolay bir çözüm).
        5. self.adet += 1
        """
        raise NotImplementedError

    def sil(self, puan, oyuncu):
        """TODO (Üye 1) — DÖNGÜYLE yazın.

        Üç durum: yaprak, tek çocuklu, iki çocuklu (sağ alt ağacın en
        küçüğüyle — in-order ardılı — yer değiştir). Silinen düğüme giden
        yoldaki herkesin boyut'u 1 azalır. Yoksa KeyError. self.adet -= 1.
        """
        raise NotImplementedError
