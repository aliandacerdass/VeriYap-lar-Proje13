# Proje 13: Turnuva Sıralama Tablosu ve Oyuncu Sıra İstatistiği

Çevrimiçi bir oyun için canlı sıralama tablosu. Puanlar değiştikçe tablo
güncellenir; **"sıram kaçıncı?"**, **"ilk 10 kim?"** ve **"puanı X ile Y
arasındakiler"** sorguları hızlı yanıtlanır. Dengesiz BST ile AVL ağacının
yüksekliği ve işlem maliyeti, artan puanlı veriyle karşılaştırılır.

Odak veri yapıları: **BST, AVL ağacı, Heap**. Hepsi elle yazılır; Python'un
hazır yapıları (`heapq`, `bisect`, `sortedcontainers`) yalnızca testlerde
doğrulama için kullanılır.

## Hocanın istedikleri → nerede?

| İstek | Dosya |
|---|---|
| Puan ekleme / güncelleme | `tablo.py` → `SiralamaTablosu.puan_guncelle` |
| İlk 10 listesi | `ortak/arayuz.py` → `ilk_k`, `heap/min_heap.py` → `ilk_k_heap` |
| Sıra sorgusu (alt ağaç boyutu) | `ortak/arayuz.py` → `sira`, `Dugum.boyut` |
| Puanı X–Y arasındakiler | `ortak/arayuz.py` → `aralik` |
| BST | `agaclar/bst.py` |
| AVL | `agaclar/avl.py` |
| Heap | `heap/min_heap.py` |
| BST ve AVL yükseklik/maliyet karşılaştırması | `deney/olcum.py`, `deney/grafik.py` |

## Görev dağılımı

| Üye | Sorumluluk | Dosyalar | Kodunu inceler |
|---|---|---|---|
| Üye 1 | Ortak sorgular (sıra, k-ıncı, aralık, ilk k), BST ekle/sil | `ortak/arayuz.py`, `agaclar/bst.py` | Üye 2 |
| Üye 2 | AVL: rotasyonlar, ekle/sil, yükseklik + boyut güncelleme | `agaclar/avl.py` | Üye 1 |
| Üye 3 | MinHeap, heap ile ilk 10, sıralama tablosu | `heap/min_heap.py`, `tablo.py` | Üye 4 |
| Üye 4 | Deney ölçümü, grafikler, rapor birleştirme | `deney/olcum.py`, `deney/grafik.py`, `rapor/` | Üye 3 |

İsimleri buraya yazın: Üye 1 = …, Üye 2 = …, Üye 3 = …, Üye 4 = …

Her dosyada `TODO (Üye N)` yazan yerler o kişinin işidir. **Hazır;
değiştirmeden kullanın** yazan dosyalar (veri üretimi, testler, doğrulayıcı)
ortaktır; değişiklik gerekiyorsa önce grupta konuşun.

## Ortak kurallar (sözleşme)

Ayrıntısı `ortak/arayuz.py` dosyasının başında:

- Oyuncu kimliği tam sayıdır (`int`).
- Ağaç anahtarı `(-puan, oyuncu)`: yüksek puan önde, eşit puanda küçük numara önde.
- Listeler `(puan, oyuncu)` demetleri döndürür, liderden sonuncuya.
- Sıra 1'den başlar.
- Ziyaret edilen her düğüm için tam bir kez `self._karsilastir(...)` çağrılır;
  her tekli rotasyon 1 sayılır. Deneydeki maliyet bu sayaçlardan gelir.
- BST ve ortak sorgular **döngüyle** yazılır. Artan veride BST derinliği n
  olur ve özyineleme `RecursionError` verir.

## Kurulum ve çalıştırma

Python 3.10 veya üstü gerekir.

```bash
git clone https://github.com/aliandacerdass/VeriYap-lar-Proje13.git
```

```bash
cd VeriYap-lar-Proje13
```

```bash
pip install -r requirements.txt
```

Testler (başta hepsi kırmızıdır; her üye kendi kısmını yazdıkça yeşile döner):

```bash
python -m pytest
```

Yalnızca kendi kısmınızın testleri:

```bash
python -m pytest -k "BST"
```

```bash
python -m pytest testler/test_heap.py
```

Demo ve deney:

```bash
python tablo.py
```

```bash
python -m deney.olcum
```

```bash
python -m deney.grafik
```

## Git ile çalışma düzeni

1. `main` dalına doğrudan yazılmaz. Herkes kendi dalını açar:

   ```bash
   git checkout -b uye2-avl
   ```

2. Küçük ve sık commit atın, dalınızı GitHub'a gönderin:

   ```bash
   git push -u origin uye2-avl
   ```

3. GitHub'da **Pull Request** açın; tablodaki inceleyici onaylayınca `main`'e
   birleştirilir.
4. Çalışmaya başlamadan önce `main`'deki son hali alın:

   ```bash
   git pull origin main
   ```

5. Bir saatten fazla takılırsanız gruba yazın.

## Takvim

| Hafta | Hedef |
|---|---|
| 1 | Bu iskelet üzerinde anlaşma, arayüz donar, herkes kendi dalını açar |
| 2 | BST, AVL, MinHeap yazılır; kendi testleri yeşil |
| 3 | Birleştirme, `tablo.py` demosu, deneyler ve grafikler |
| 4 | Rapor, sunum provası; teslimden 2 gün önce kod donar |

## Beklenen deney sonuçları (artan veri)

Sayaç sözleşmesine uyulursa sonuçlarınız bunlarla birebir tutmalı:

| n | BST yükseklik | AVL yükseklik | BST karşılaştırma | AVL karşılaştırma | AVL rotasyon |
|---:|---:|---:|---:|---:|---:|
| 500 | 500 | 9 | 124.750 | 3.989 | 491 |
| 1.000 | 1.000 | 10 | 499.500 | 8.977 | 990 |
| 2.000 | 2.000 | 11 | 1.999.000 | 19.953 | 1.989 |
| 4.000 | 4.000 | 12 | 7.998.000 | 43.905 | 3.988 |
| 8.000 | 8.000 | 13 | 31.996.000 | 95.809 | 7.987 |
