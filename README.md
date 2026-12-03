# Proje 13: Turnuva Sıralama Tablosu ve Oyuncu Sıra İstatistiği

Çevrimiçi bir oyun için canlı sıralama tablosu, **web tabanlı etkileşimli bir
simülasyon** olarak. Puanlar değiştikçe tablo güncellenir; **"sıram
kaçıncı?"**, **"ilk 10 kim?"** ve **"puanı X ile Y arasındakiler"** sorguları
hızlı yanıtlanır. Her işlem dengesiz BST, AVL ve sıralı dizi üzerinde aynı
anda yapılır; ağaçlar, ziyaret edilen düğümler, rotasyonlar ve heap dizisi
ekranda izlenir.

Odak veri yapıları: **BST, AVL ağacı, Heap**. Hepsi elle yazılır.
Bağımlılık yok: tarayıcı için düz HTML/CSS/JavaScript (ES modülleri),
testler ve deney için Node.js.

**Teslim: 18 Aralık 2026.** Sunumlar 14. haftada.

## Şartlar → nerede?

| Şart | Karşılayan |
|---|---|
| Puan ekleme / güncelleme | `src/tablo.js` → `puanGuncelle` |
| İlk 10 listesi | `src/ortak/arayuz.js` → `ilkK`; `src/heap/minHeap.js` → `ilkKHeap` |
| Sıra sorgusu (alt ağaç boyutu) | `src/ortak/arayuz.js` → `sira`, `Dugum.boyut` |
| Puanı X–Y arasındakiler | `src/ortak/arayuz.js` → `aralik` |
| BST / AVL / Heap | `src/agaclar/bst.js`, `src/agaclar/avl.js`, `src/heap/minHeap.js` |
| BST ve AVL yükseklik/maliyet karşılaştırması | `src/deney/olcum.js`, Deney sekmesi |
| Ortak 1: web ile etkileşimli simülasyon, durum görsel izlenir | `index.html`, `src/gorsel/` |
| Ortak 2: ADT, temsil, invariant, maliyet | `rapor/README.md` taslağı |
| Ortak 3: alternatif veri yapısı, ölçümle savunma | `src/alternatif/siraliDizi.js` (AVL'ye karşı); heap ile ilk 10 (ağaca karşı) |
| Ortak 4: 100 ve 10.000 kayıtta davranış | `N_DEGERLERI` = 100 … 10.000 |

## Görev dağılımı

| Üye | Sorumluluk | Dosyalar | Kodunu inceler |
|---|---|---|---|
| Üye 1 | Ortak sorgular (sıra, k-ıncı, aralık, ilk k), BST ekle/sil | `src/ortak/arayuz.js`, `src/agaclar/bst.js` | Üye 2 |
| Üye 2 | AVL: rotasyonlar, ekle/sil, yükseklik + boyut, rotasyon olayları | `src/agaclar/avl.js` | Üye 1 |
| Üye 3 | MinHeap, heap ile ilk 10, sıralama tablosu, arayüz geliştirmeleri | `src/heap/minHeap.js`, `src/tablo.js`, `src/gorsel/` | Üye 4 |
| Üye 4 | Alternatif yapı (sıralı dizi), deney ölçümü, grafikler, rapor birleştirme | `src/alternatif/`, `src/deney/olcum.js`, `grafikCiz`, `rapor/` | Üye 3 |

İsimleri buraya yazın: Üye 1 = …, Üye 2 = …, Üye 3 = …, Üye 4 = …

Her dosyada `TODO (Üye N)` yazan yerler o kişinin işidir. Yazılmamış her
fonksiyon `YazilmadiHatasi` atar; arayüz bunu "henüz yazılmadı" diye gösterir,
yani sayfa her zaman açılır. **Hazır; değiştirmeden kullanın** yazan dosyalar
(veri üretimi, testler, doğrulayıcı) ortaktır.

## Ortak kurallar (sözleşme)

Ayrıntısı `src/ortak/arayuz.js` dosyasının başında:

- Oyuncu kimliği tam sayıdır.
- Sıralama: yüksek puan önde, eşit puanda küçük numara önde (`sirayaGore`).
- Listeler `{puan, oyuncu}` döndürür, liderden sonuncuya. Sıra 1'den başlar.
- Ziyaret edilen her düğüm için tam bir kez `this._karsilastir(...)` çağrılır
  (sayaç + ekrandaki sarı yol); her tekli rotasyon 1 sayılır.
- BST ve ortak sorgular **döngüyle** yazılır. Artan veride BST derinliği
  10.000 olur ve özyineleme yığını taşırır.

## Kurulum ve çalıştırma

Node.js 18 veya üstü yeterli, `npm install` gerekmez.

```bash
git clone https://github.com/aliandacerdass/VeriYap-lar-Proje13.git
```

```bash
cd VeriYap-lar-Proje13
```

Simülasyon (sonra tarayıcıda http://localhost:8000):

```bash
npm start
```

Testler (başta kırmızıdır; her üye kendi kısmını yazdıkça yeşile döner):

```bash
npm test
```

Yalnız bir dosyanın testleri:

```bash
node --test testler/heap.test.js
```

Yalnız BST testleri:

```bash
node --test --test-name-pattern="BST" testler/agaclar.test.js
```

Deney (terminal, `rapor/sonuclar.csv` yazar):

```bash
npm run deney
```

Sunum için siteyi yayınlamak isterseniz: GitHub'da Settings → Pages →
"Deploy from a branch" → `main`, `/ (root)`. Ek ayar gerekmez.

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

## Takvim (teslim 18 Aralık Cuma)

| Tarih | Hedef |
|---|---|
| 3–4 Ara | İlk toplantı: iskelet üzerinde anlaşma, arayüz donar, herkes kendi dalını açar |
| 5–9 Ara | BST, AVL, MinHeap, sıralı dizi, tablo yazılır; kendi testleri yeşil |
| 10–13 Ara | Birleştirme, simülasyonda uçtan uca deneme, deney + grafikler |
| 14–16 Ara | Rapor; 16 Ara akşamı kod donar |
| 17 Ara | Raporun son okuması, sunum provası |
| 18 Ara | Teslim |

## Beklenen deney sonuçları (artan veri)

Sayaç sözleşmesine uyulursa bu değerler birebir çıkmalı (testler de bunları
kontrol eder). Sıralı dizinin "kaydırma" sayısı BST'nin karşılaştırma
sayısına eşittir: ikisi de her eklemede tüm yapıyı geçer.

| n | BST yükseklik | AVL yükseklik | BST karşılaştırma | AVL karşılaştırma | AVL rotasyon | Sıralı dizi kaydırma |
|---:|---:|---:|---:|---:|---:|---:|
| 100 | 100 | 7 | 4.950 | 573 | 93 | 4.950 |
| 1.000 | 1.000 | 10 | 499.500 | 8.977 | 990 | 499.500 |
| 10.000 | 10.000 | 14 | 49.995.000 | 123.617 | 9.986 | 49.995.000 |
