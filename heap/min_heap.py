"""Dizi tabanlı ikili min-heap ve heap ile 'ilk k'. Sorumlu: Üye 3.

heapq KULLANMAYIN (yalnızca testlerde doğrulama için kullanılır).

Dizi düzeni: i. elemanın çocukları 2i+1 ve 2i+2, ebeveyni (i-1)//2.
"""


class MinHeap:
    def __init__(self, oncelik=None):
        """oncelik: elemandan karşılaştırılacak değeri üreten fonksiyon.

        Verilmezse eleman kendisiyle karşılaştırılır. Örnek:
        MinHeap(oncelik=lambda e: (e[0], -e[1]))
        """
        self._dizi = []
        self._oncelik = oncelik if oncelik is not None else (lambda e: e)
        self.karsilastirma = 0  # deney için: kaç kez iki eleman kıyaslandı

    def __len__(self):
        return len(self._dizi)

    def _kucuk(self, i, j):
        """dizi[i] dizi[j]'den önce mi gelmeli? (sayacı artırır)"""
        self.karsilastirma += 1
        return self._oncelik(self._dizi[i]) < self._oncelik(self._dizi[j])

    def tepe(self):
        """En küçük eleman (silmeden). Boşsa IndexError. TODO (Üye 3)"""
        raise NotImplementedError

    def ekle(self, eleman):
        """Sona ekle, _yukari_tasi. O(log n). TODO (Üye 3)"""
        raise NotImplementedError

    def cikar(self):
        """En küçüğü çıkar ve döndür: son elemanı köke koy, _asagi_tasi.
        Boşsa IndexError. O(log n). TODO (Üye 3)"""
        raise NotImplementedError

    def degistir(self, eleman):
        """Tepeyi çıkarıp eleman'ı ekler (tek _asagi_tasi ile), eski tepeyi
        döndürür. İlk-k için işe yarar. TODO (Üye 3)"""
        raise NotImplementedError

    def _yukari_tasi(self, i):
        raise NotImplementedError

    def _asagi_tasi(self, i):
        raise NotImplementedError


def ilk_k_heap(kayitlar, k=10):
    """kayitlar: (puan, oyuncu) demetleri. En iyi k tanesini liderden başlayarak döndür.

    TODO (Üye 3): k elemanlık MinHeap tut; tepede 'en kötü' aday olsun.
    'Kötü' = düşük puan; eşit puanda büyük oyuncu numarası
    → oncelik=lambda e: (e[0], -e[1]).
    Yeni kayıt tepeden iyiyse degistir(). Sonda heap'i boşaltıp ters çevir.
    Maliyet O(n log k).
    """
    raise NotImplementedError
