"""Deney ve testler için veri üretimi. Hazır; değiştirmeden kullanın."""

import random


def artan_puanlar(n):
    """[(10, 1), (20, 2), ...] — ana deney: her yeni puan öncekilerden büyük."""
    return [(10 * i, i) for i in range(1, n + 1)]


def rastgele_puanlar(n, tohum=13):
    """Aynı kayıtlar karışık sırada (kontrol deneyi). Tohum sabit → tekrarlanabilir."""
    veri = artan_puanlar(n)
    random.Random(tohum).shuffle(veri)
    return veri
