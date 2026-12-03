"""BST ve AVL karşılaştırma deneyi. Sorumlu: Üye 4.

Çalıştırma:  python -m deney.olcum
Çıktı:       deney/sonuclar.csv
"""

import csv
import time
from pathlib import Path

from agaclar import AVL, BST
from deney.veri import artan_puanlar, rastgele_puanlar

N_DEGERLERI = [500, 1000, 2000, 4000, 8000]
VERI_TURLERI = {"artan": artan_puanlar, "rastgele": rastgele_puanlar}
AGACLAR = [BST, AVL]
CIKTI = Path(__file__).with_name("sonuclar.csv")
ALANLAR = ["agac", "veri", "n", "yukseklik", "ekleme_karsilastirma",
           "rotasyon", "ekleme_sn", "ort_sira_sorgu_us"]


def olc(agac_sinifi, veri):
    """Tek bir (ağaç, veri) ölçümü → ALANLAR'daki anahtarlarla bir sözlük.

    TODO (Üye 4):
      1. agac = agac_sinifi(); time.perf_counter() ile tüm veriyi ekle.
      2. yükseklik, agac.sayac['karsilastirma'], agac.sayac['rotasyon'] al.
      3. 1000 rastgele oyuncu için sira() süresinin ortalamasını mikro saniye
         olarak ölç (önce sayaci_sifirla() — sorgu karşılaştırmalarını ayrıca
         raporlamak isterseniz yeni bir alan ekleyin).
    """
    raise NotImplementedError


def main():
    satirlar = []
    for n in N_DEGERLERI:
        for veri_adi, uret in VERI_TURLERI.items():
            veri = uret(n)
            for sinif in AGACLAR:
                sonuc = olc(sinif, veri)
                sonuc.update(agac=sinif.ad, veri=veri_adi, n=n)
                satirlar.append(sonuc)
                print(sonuc)
    with CIKTI.open("w", newline="", encoding="utf-8") as f:
        yazici = csv.DictWriter(f, fieldnames=ALANLAR)
        yazici.writeheader()
        yazici.writerows(satirlar)
    print(f"Yazıldı: {CIKTI}")


if __name__ == "__main__":
    main()
