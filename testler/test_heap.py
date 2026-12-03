import heapq
import random

import pytest

from heap import MinHeap, ilk_k_heap


def test_heap_siralar():
    rnd = random.Random(13)
    sayilar = [rnd.randrange(1000) for _ in range(300)]
    h = MinHeap()
    for s in sayilar:
        h.ekle(s)
    assert len(h) == 300 and h.tepe() == min(sayilar)
    assert [h.cikar() for _ in range(300)] == sorted(sayilar)


def test_bos_heap():
    h = MinHeap()
    with pytest.raises(IndexError):
        h.tepe()
    with pytest.raises(IndexError):
        h.cikar()


def test_degistir():
    h = MinHeap()
    for s in (5, 3, 8):
        h.ekle(s)
    assert h.degistir(6) == 3
    assert [h.cikar() for _ in range(3)] == [5, 6, 8]


def test_oncelik_fonksiyonu():
    h = MinHeap(oncelik=lambda e: -e)  # max-heap gibi davranır
    for s in (4, 9, 1):
        h.ekle(s)
    assert h.cikar() == 9


def test_ilk_k_heap_heapq_ile_ayni():
    rnd = random.Random(7)
    kayitlar = [(rnd.randrange(100), i) for i in range(1000)]  # çok sayıda eşit puan
    beklenen = heapq.nsmallest(10, kayitlar, key=lambda e: (-e[0], e[1]))
    assert ilk_k_heap(kayitlar, 10) == beklenen
    assert ilk_k_heap(kayitlar[:4], 10) == sorted(kayitlar[:4], key=lambda e: (-e[0], e[1]))
