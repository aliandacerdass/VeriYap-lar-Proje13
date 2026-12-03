# Rapor taslağı

Herkes kendi bölümünü yazar, Üye 4 birleştirir. Ölçümler `npm run deney`
ile `rapor/sonuclar.csv` dosyasına yazılır; grafikler Deney sekmesinden.

Ortak şart 2 gereği **her veri yapısı için dört başlık** zorunlu:
**ADT arayüzü, temsil, değişmez (invariant), operasyon maliyetleri (zaman ve bellek).**

## Bölümler

1. **Giriş:** Problem ve istenen sorgular; simülasyonun ekran görüntüsü. (Üye 4)
2. **Tasarım:** Sıralama kuralı (`sirayaGore`), alt ağaç boyutu fikri, modül yapısı, sayaç sözleşmesi. (Üye 1)
3. **BST** (Üye 1) — ADT, temsil, değişmez, maliyet.
4. **AVL** (Üye 2) — aynı dört başlık + dört rotasyon durumu, şekillerle (simülasyondan ekran görüntüsü).
5. **Heap** (Üye 3) — aynı dört başlık + k elemanlı pencereyle ilk 10.
6. **Sıralama tablosu ve simülasyon** (Üye 3) — puan güncelleme akışı, arayüzün neyi gösterdiği.
7. **Alternatif yapı: sıralı dizi** (Üye 4) — aynı dört başlık.
8. **Deney** (Üye 4) — yöntem (n değerleri, artan/rastgele veri, ölçülenler), tablo, grafikler.
9. **Seçim vakaları** (Ortak şart 3, herkes):
   - Sıra sorgusu için AVL mi, sıralı dizi mi? Sıralı dizide sorgu O(log n) ama her güncelleme O(n) kaydırma. Ölçümle: güncelleme sıksa AVL.
   - İlk 10 için ağaçtan okuma mı, heap mi? Ağaç hazırsa O(log n + 10); heap tek seferlik taramada O(n log 10). Ölçümle karşılaştırın.
   - Dengesiz BST neden seçilmez? Artan veride ölçülen 49.995.000 ve 123.617 karşılaştırma.
10. **Ölçek: 100 ve 10.000 kayıt** (Ortak şart 4, herkes) — n 100 kat artınca BST'de maliyet yaklaşık 10.000 kat, AVL'de yaklaşık 200 kat artar; nedenini açıklayın. Rastgele veride BST'nin neden iyi davrandığını da yorumlayın.
11. **Sonuç.**

## Doldurulacak özet tablo

| Yapı | Temsil | Değişmez | Ekle/sil | Sıra | İlk 10 | X–Y aralığı | Bellek |
|---|---|---|---|---|---|---|---|
| BST | Düğüm: puan, oyuncu, sol, sağ, boyut | sol < düğüm < sağ (sıralama kuralına göre); boyut = alt ağaç düğüm sayısı | ort. O(log n), en kötü O(n) | ort. O(log n), en kötü O(n) | O(h + 10) | O(h + m) | O(n) |
| AVL | BST + yükseklik alanı | BST değişmezleri + her düğümde \|denge\| ≤ 1 | O(log n) | O(log n) | O(log n + 10) | O(log n + m) | O(n) |
| Min-heap | Dizi; çocuklar 2i+1, 2i+2 | Ebeveyn çocuklarından önce gelir | O(log k) | — | tarama O(n log k) | — | O(k) |
| Sıralı dizi | Liderden sonuncuya dizi | Dizi her an sıralı | O(n) kaydırma | O(log n) | O(10) | O(log n + m) | O(n) |

h = ağaç yüksekliği, m = aralıktaki kayıt sayısı, k = 10.
