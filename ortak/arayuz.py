"""Ortak arayüz: BST ve AVL bu dosyadaki sınıftan türetilir.

BU DOSYADAKİ İMZALAR 1. HAFTANIN SONUNDA DONAR.
Değiştirmek gerekirse önce grupta konuşulur; çünkü testler, tablo ve deney
kodu bu isimlere göre yazılır.

Sözleşme (herkes buna uyar):
  * Oyuncu kimliği (oyuncu) bir tam sayıdır (int).
  * Ağaç anahtarı: (-puan, oyuncu). Yüksek puan önce gelir; eşit puanda
    küçük oyuncu numarası önce gelir. Yardımcı: anahtar(puan, oyuncu).
  * Listeler hep (puan, oyuncu) demetleri döndürür, liderden sonuncuya doğru.
  * Sıra 1'den başlar: sira(...) == 1 lider demektir.
  * Karşılaştırma sayacı: arama/ekleme/silme yolunda ziyaret edilen HER düğüm
    için tam bir kez self._karsilastir(...) çağrılır. Rotasyon sayacı: her
    tekli rotasyon 1 sayılır (çift rotasyon = 2).
"""


class Dugum:
    __slots__ = ("puan", "oyuncu", "sol", "sag", "yukseklik", "boyut")

    def __init__(self, puan, oyuncu):
        self.puan = puan
        self.oyuncu = oyuncu
        self.sol = None
        self.sag = None
        self.yukseklik = 1  # yalnız AVL kullanır (yaprak = 1)
        self.boyut = 1      # bu düğümün alt ağacındaki düğüm sayısı

    def __repr__(self):
        return f"Dugum(puan={self.puan}, oyuncu={self.oyuncu}, boyut={self.boyut})"


def anahtar(puan, oyuncu):
    """Sıralama anahtarı. Küçük anahtar = daha iyi sıra."""
    return (-puan, oyuncu)


def boyut(d):
    """None güvenli boyut."""
    return d.boyut if d is not None else 0


def yukseklik(d):
    """None güvenli yükseklik (AVL için)."""
    return d.yukseklik if d is not None else 0


class SiralamaAgaci:
    """BST ve AVL'nin ortak tabanı.

    Alt sınıflar yalnızca ekle() ve sil() yazar (dengeleme farkı oradadır).
    Sorgu metotları (sira, kinci, aralik, ilk_k, sirali) ağacı DEĞİŞTİRMEZ,
    bu yüzden burada bir kez yazılır ve iki ağaç da aynısını kullanır.
    Hepsi İTERATİF yazılmalı: artan veride BST'nin derinliği n olur ve Python
    özyinelemesi 1000 civarında RecursionError verir.
    """

    ad = "soyut"

    def __init__(self):
        self.kok = None
        self.adet = 0
        self.sayac = {"karsilastirma": 0, "rotasyon": 0}

    def __len__(self):
        return self.adet

    def sayaci_sifirla(self):
        self.sayac["karsilastirma"] = 0
        self.sayac["rotasyon"] = 0

    def _karsilastir(self, hedef, d):
        """hedef anahtarını d düğümüyle karşılaştırır ve sayacı artırır.

        Dönüş: -1 → sola git, 1 → sağa git, 0 → bulundu.
        """
        self.sayac["karsilastirma"] += 1
        dk = (-d.puan, d.oyuncu)
        if hedef < dk:
            return -1
        if hedef > dk:
            return 1
        return 0

    def yukseklik(self):
        """Kökten en derin yaprağa düğüm sayısı (boş ağaç = 0). İteratif."""
        if self.kok is None:
            return 0
        en, yigin = 0, [(self.kok, 1)]
        while yigin:
            d, h = yigin.pop()
            en = max(en, h)
            if d.sol:
                yigin.append((d.sol, h + 1))
            if d.sag:
                yigin.append((d.sag, h + 1))
        return en

    # ------------------------------------------------------------------
    # Alt sınıfların yazacağı işlemler (BST: Üye 1, AVL: Üye 2)
    # ------------------------------------------------------------------
    def ekle(self, puan, oyuncu):
        """Yeni oyuncu ekler. Aynı (puan, oyuncu) zaten varsa ValueError."""
        raise NotImplementedError

    def sil(self, puan, oyuncu):
        """Oyuncuyu siler. Yoksa KeyError."""
        raise NotImplementedError

    # ------------------------------------------------------------------
    # Ortak sorgular — Üye 1 yazar, iki ağaç da kullanır
    # ------------------------------------------------------------------
    def sira(self, puan, oyuncu):
        """'Sıram kaçıncı?' — 1 tabanlı sıra. Yoksa KeyError.

        TODO (Üye 1): kökten in; sağa geçtiğin her düğümde
        boyut(d.sol) + 1 kadar 'önümdeki' sayısını artır. O(yükseklik).
        """
        raise NotImplementedError

    def kinci(self, k):
        """k. sıradaki oyuncu (1 tabanlı) → (puan, oyuncu). Geçersiz k → IndexError.

        TODO (Üye 1): boyut alanlarıyla kökten in. O(yükseklik).
        """
        raise NotImplementedError

    def aralik(self, x, y):
        """Puanı x ile y arasında (ikisi dahil) olanlar, liderden başlayarak.

        TODO (Üye 1): iteratif in-order gezinti; aralık dışındaki alt ağaçlara
        hiç girme (budama). O(yükseklik + m).
        """
        raise NotImplementedError

    def ilk_k(self, k=10):
        """İlk k oyuncu (k > adet ise hepsi), liderden başlayarak.

        TODO (Üye 1): iteratif in-order, k elemanda dur. O(yükseklik + k).
        """
        raise NotImplementedError

    def sirali(self):
        """Tüm oyuncular, liderden sonuncuya. TODO (Üye 1): iteratif in-order."""
        raise NotImplementedError
