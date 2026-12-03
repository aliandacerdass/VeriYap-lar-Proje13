"""Test yardımcıları. Hazır; değiştirmeden kullanın."""

from agaclar import AVL


def dogrula(agac):
    """Ağacın iç tutarlılığını baştan sayarak kontrol eder (iteratif).

    * in-order gezinti anahtarlara göre kesin artan mı?
    * her düğümün boyut alanı gerçekten alt ağaç boyutu mu?
    * adet doğru mu?
    * AVL ise: yukseklik alanları doğru ve her düğümde |denge| <= 1 mi?
    """
    gercek_boyut, gercek_yuks = {}, {}
    yigin = [(agac.kok, False)] if agac.kok else []
    while yigin:  # iteratif post-order
        d, cocuklar_bitti = yigin.pop()
        if not cocuklar_bitti:
            yigin.append((d, True))
            for c in (d.sol, d.sag):
                if c is not None:
                    yigin.append((c, False))
            continue
        sb = gercek_boyut.get(id(d.sol), 0) if d.sol else 0
        sgb = gercek_boyut.get(id(d.sag), 0) if d.sag else 0
        sy = gercek_yuks.get(id(d.sol), 0) if d.sol else 0
        sgy = gercek_yuks.get(id(d.sag), 0) if d.sag else 0
        gercek_boyut[id(d)] = sb + sgb + 1
        gercek_yuks[id(d)] = max(sy, sgy) + 1
        assert d.boyut == gercek_boyut[id(d)], f"{d}: boyut {d.boyut}, olması gereken {gercek_boyut[id(d)]}"
        if isinstance(agac, AVL):
            assert d.yukseklik == gercek_yuks[id(d)], f"{d}: yukseklik alanı yanlış"
            assert abs(sy - sgy) <= 1, f"{d}: AVL dengesi bozuk ({sy} - {sgy})"

    anahtarlar, yigin, d = [], [], agac.kok
    while yigin or d:  # iteratif in-order
        while d:
            yigin.append(d)
            d = d.sol
        d = yigin.pop()
        anahtarlar.append((-d.puan, d.oyuncu))
        d = d.sag
    assert all(a < b for a, b in zip(anahtarlar, anahtarlar[1:])), "in-order sırası bozuk"
    assert len(anahtarlar) == len(agac) == agac.adet, "adet yanlış"
