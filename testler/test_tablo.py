import pytest

from tablo import SiralamaTablosu
from testler.yardimci import dogrula


def test_guncelleme_sirayi_degistirir(agac_sinifi):
    t = SiralamaTablosu(agac_sinifi())
    for oyuncu, puan in [(1, 100), (2, 200), (3, 300)]:
        t.puan_guncelle(oyuncu, puan)
    assert t.sira(1) == 3
    t.puan_guncelle(1, 500)  # eski kayıt silinip yenisi eklenmeli
    assert t.sira(1) == 1 and t.sira(3) == 2
    assert len(t.agac) == 3
    dogrula(t.agac)


def test_ilk10_agac_ve_heap_ayni(agac_sinifi):
    t = SiralamaTablosu(agac_sinifi())
    for i in range(1, 40):
        t.puan_guncelle(i, (i * 37) % 50)
    assert t.ilk10("agac") == t.ilk10("heap")
    assert len(t.ilk10()) == 10


def test_aralik_ve_sil(agac_sinifi):
    t = SiralamaTablosu(agac_sinifi())
    for oyuncu, puan in [(1, 10), (2, 20), (3, 30), (4, 40)]:
        t.puan_guncelle(oyuncu, puan)
    assert t.aralik(15, 35) == [(30, 3), (20, 2)]
    t.oyuncu_sil(3)
    assert t.aralik(15, 35) == [(20, 2)]
    with pytest.raises(KeyError):
        t.sira(3)
