"""BST ve AVL için ortak testler. Her test iki ağaçta da koşar."""

import math
import random

import pytest

from agaclar import AVL, BST
from deney.veri import artan_puanlar, rastgele_puanlar
from testler.yardimci import dogrula


def doldur(agac, kayitlar):
    for puan, oyuncu in kayitlar:
        agac.ekle(puan, oyuncu)
    return agac


def beklenen_sira(kayitlar):
    """Referans: Python sort ile liderden sonuncuya."""
    return sorted(kayitlar, key=lambda e: (-e[0], e[1]))


ORNEK = [(50, 1), (80, 2), (30, 3), (80, 4), (10, 5), (95, 6), (60, 7), (30, 8)]


def test_bos_agac(agac_sinifi):
    a = agac_sinifi()
    assert len(a) == 0 and a.yukseklik() == 0
    assert a.ilk_k(10) == [] and a.aralik(0, 100) == [] and a.sirali() == []


def test_ekle_sirali(agac_sinifi):
    a = doldur(agac_sinifi(), ORNEK)
    dogrula(a)
    assert a.sirali() == beklenen_sira(ORNEK)


def test_ayni_oyuncu_iki_kez_eklenemez(agac_sinifi):
    a = doldur(agac_sinifi(), ORNEK)
    with pytest.raises(ValueError):
        a.ekle(50, 1)
    dogrula(a)  # başarısız ekleme boyutları bozmamalı


def test_sira_esit_puanlar_dahil(agac_sinifi):
    a = doldur(agac_sinifi(), ORNEK)
    for i, (puan, oyuncu) in enumerate(beklenen_sira(ORNEK), 1):
        assert a.sira(puan, oyuncu) == i
    assert a.sira(80, 2) == 2 and a.sira(80, 4) == 3  # eşit puanda küçük numara önde
    with pytest.raises(KeyError):
        a.sira(99, 99)


def test_kinci(agac_sinifi):
    a = doldur(agac_sinifi(), ORNEK)
    for i, kayit in enumerate(beklenen_sira(ORNEK), 1):
        assert a.kinci(i) == kayit
    for k in (0, len(ORNEK) + 1):
        with pytest.raises(IndexError):
            a.kinci(k)


def test_ilk_k(agac_sinifi):
    a = doldur(agac_sinifi(), ORNEK)
    assert a.ilk_k(3) == beklenen_sira(ORNEK)[:3]
    assert a.ilk_k(100) == beklenen_sira(ORNEK)


def test_aralik_uclar_dahil(agac_sinifi):
    a = doldur(agac_sinifi(), ORNEK)
    assert a.aralik(30, 60) == [(60, 7), (50, 1), (30, 3), (30, 8)]
    assert a.aralik(81, 94) == []
    assert a.aralik(0, 1000) == beklenen_sira(ORNEK)


@pytest.mark.parametrize("silinen", [(10, 5), (30, 3), (80, 2), (50, 1)],
                         ids=["yaprak", "tek-cocuk-olabilir", "iki-cocuk", "kok"])
def test_sil(agac_sinifi, silinen):
    a = doldur(agac_sinifi(), ORNEK)
    a.sil(*silinen)
    dogrula(a)
    kalan = [e for e in ORNEK if e != silinen]
    assert a.sirali() == beklenen_sira(kalan)
    with pytest.raises(KeyError):
        a.sil(*silinen)


def test_rastgele_islemler(agac_sinifi):
    """Rastgele ekleme/silme; her adımda doğrulama ve referansla karşılaştırma."""
    rnd = random.Random(13)
    a, model = agac_sinifi(), set()
    for adim in range(600):
        if model and rnd.random() < 0.35:
            e = rnd.choice(sorted(model))
            a.sil(*e)
            model.remove(e)
        else:
            e = (rnd.randrange(0, 200), adim)
            a.ekle(*e)
            model.add(e)
        if adim % 50 == 0:
            dogrula(a)
    dogrula(a)
    ref = beklenen_sira(model)
    assert a.sirali() == ref
    for e in rnd.sample(ref, 30):
        assert a.sira(*e) == ref.index(e) + 1


def test_bst_artan_veride_zincir_olur():
    """2000 artan ekleme: yükseklik = n. Özyinelemeli ekleme burada patlar."""
    n = 2000
    a = doldur(BST(), artan_puanlar(n))
    assert a.yukseklik() == n
    assert a.sayac["karsilastirma"] == n * (n - 1) // 2
    assert a.sira(10, 1) == n and a.sira(10 * n, n) == 1


def test_avl_artan_veride_dengeli():
    n = 1000
    a = doldur(AVL(), artan_puanlar(n))
    dogrula(a)
    assert a.yukseklik() <= 1.44 * math.log2(n + 2)
    # Sayaç sözleşmesine (arayuz.py başı) uyulursa değerler tam olarak bunlardır:
    assert a.yukseklik() == 10
    assert a.sayac["karsilastirma"] == 8977
    assert a.sayac["rotasyon"] == 990


def test_rastgele_veride_iki_agac_ayni_sonucu_verir():
    veri = rastgele_puanlar(500)
    b, v = doldur(BST(), veri), doldur(AVL(), veri)
    assert b.sirali() == v.sirali() == beklenen_sira(veri)
