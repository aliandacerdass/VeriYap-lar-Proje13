"""sonuclar.csv'den rapor grafikleri. Sorumlu: Üye 4.

Çalıştırma:  python -m deney.grafik
Çıktı:       rapor/sekiller/*.png

TODO (Üye 4), en az şu iki grafik:
  1. n – yükseklik: artan veride BST ve AVL (+ kesikli çizgiyle log2(n)).
  2. n – toplam karşılaştırma, logaritmik y ekseni.
  İsteğe bağlı: rastgele veride aynı grafikler; sıra sorgusu süresi;
  ilk 10 için heap ve AVL süre karşılaştırması.
"""

import csv
from pathlib import Path

CSV = Path(__file__).with_name("sonuclar.csv")
SEKILLER = Path(__file__).resolve().parent.parent / "rapor" / "sekiller"


def oku():
    with CSV.open(encoding="utf-8") as f:
        return list(csv.DictReader(f))


def main():
    import matplotlib.pyplot as plt  # noqa: F401  (pip install matplotlib)

    SEKILLER.mkdir(parents=True, exist_ok=True)
    satirlar = oku()  # noqa: F841
    raise NotImplementedError("Grafikleri çiz ve SEKILLER klasörüne kaydet.")


if __name__ == "__main__":
    main()
