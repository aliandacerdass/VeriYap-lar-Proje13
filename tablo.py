"""Canlı sıralama tablosu ve komut satırı demosu. Sorumlu: Üye 3.

Çalıştırma:  python tablo.py         (AVL ile)
             python tablo.py bst     (BST ile)
"""

import sys

from agaclar import AVL, BST
from heap import ilk_k_heap


class SiralamaTablosu:
    def __init__(self, agac):
        self.agac = agac
        self.puanlar = {}  # oyuncu -> güncel puan

    def puan_guncelle(self, oyuncu, yeni_puan):
        """Oyuncu yoksa ekler, varsa eski kaydı silip yenisini ekler. TODO (Üye 3)"""
        raise NotImplementedError

    def oyuncu_sil(self, oyuncu):
        """Oyuncuyu tablodan ve ağaçtan çıkarır. Yoksa KeyError. TODO (Üye 3)"""
        raise NotImplementedError

    def sira(self, oyuncu):
        """Oyuncunun sırası (1 = lider). Yoksa KeyError. TODO (Üye 3)"""
        raise NotImplementedError

    def ilk10(self, yontem="agac"):
        """yontem='agac' → self.agac.ilk_k(10); yontem='heap' → ilk_k_heap
        ile self.puanlar üzerinden. İkisi aynı listeyi vermeli. TODO (Üye 3)"""
        raise NotImplementedError

    def aralik(self, x, y):
        """Puanı x..y arasındaki oyuncular. TODO (Üye 3)"""
        raise NotImplementedError


YARDIM = """Komutlar:
  p <oyuncu> <puan>   puan ekle / güncelle
  s <oyuncu>          sıram kaçıncı?
  t                   ilk 10 (ağaçtan)
  th                  ilk 10 (heap ile)
  a <x> <y>           puanı x ile y arasındakiler
  d <oyuncu>          oyuncuyu sil
  y                   ağaç yüksekliği ve sayaçlar
  q                   çıkış"""


def menu(agac_turu="avl"):
    agac = BST() if agac_turu == "bst" else AVL()
    tablo = SiralamaTablosu(agac)
    print(f"Sıralama tablosu ({agac.ad}). 'h' yardım.")
    while True:
        try:
            parca = input("> ").split()
        except EOFError:
            break
        if not parca:
            continue
        k, arg = parca[0], parca[1:]
        try:
            if k == "q":
                break
            elif k == "h":
                print(YARDIM)
            elif k == "p":
                tablo.puan_guncelle(int(arg[0]), int(arg[1]))
                print(f"oyuncu {arg[0]} → {arg[1]} puan, sıra {tablo.sira(int(arg[0]))}")
            elif k == "s":
                print(f"oyuncu {arg[0]}: {tablo.sira(int(arg[0]))}. sırada")
            elif k in ("t", "th"):
                for i, (puan, oyuncu) in enumerate(tablo.ilk10("heap" if k == "th" else "agac"), 1):
                    print(f"{i:>2}. oyuncu {oyuncu:<8} {puan}")
            elif k == "a":
                for puan, oyuncu in tablo.aralik(int(arg[0]), int(arg[1])):
                    print(f"oyuncu {oyuncu:<8} {puan}")
            elif k == "d":
                tablo.oyuncu_sil(int(arg[0]))
            elif k == "y":
                print(f"yükseklik {agac.yukseklik()}, oyuncu {len(agac)}, sayaç {agac.sayac}")
            else:
                print("Bilinmeyen komut. 'h' yardım.")
        except NotImplementedError:
            print("Bu özellik henüz yazılmadı.")
        except (IndexError, ValueError):
            print("Eksik ya da hatalı argüman. 'h' yardım.")
        except KeyError:
            print("Böyle bir oyuncu yok.")


if __name__ == "__main__":
    menu(sys.argv[1].lower() if len(sys.argv) > 1 else "avl")
