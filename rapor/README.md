# Rapor taslağı

Herkes kendi bölümünü yazar, Üye 4 birleştirir. Grafikler `rapor/sekiller/`
klasörüne `python -m deney.grafik` ile üretilir.

1. **Giriş:** Problem, canlı sıralama tablosunun istenen sorguları. (Üye 4)
2. **Tasarım:** Anahtar `(-puan, oyuncu)`, alt ağaç boyutu fikri, sınıf yapısı. (Üye 1)
3. **BST:** Ekleme, silme, sıra / k-ıncı / aralık algoritmaları ve karmaşıklıkları. (Üye 1)
4. **AVL:** Dört rotasyon durumu (şekillerle), yükseklik ve boyut güncelleme, silmede dengeleme. (Üye 2)
5. **Heap:** Dizi tabanlı min-heap, k elemanlı pencereyle ilk 10, AVL'den okumayla karşılaştırma. (Üye 3)
6. **Sıralama tablosu ve demo:** Puan güncelleme akışı, örnek ekran çıktısı. (Üye 3)
7. **Deney:** Yöntem (n değerleri, veri türleri, ölçülenler), tablo, grafikler. (Üye 4)
8. **Sonuç ve yorum:** Artan veride BST neden zincir olur, AVL neden O(log n) kalır;
   rastgele veride fark neden küçülür. (Herkes)

## Karmaşıklık tablosu (rapora girecek)

| İşlem | BST ortalama | BST en kötü (artan veri) | AVL |
|---|---|---|---|
| Ekle / sil / güncelle | O(log n) | O(n) | O(log n) |
| Sıra sorgusu | O(log n) | O(n) | O(log n) |
| k. oyuncu | O(log n) | O(n) | O(log n) |
| İlk 10 | O(log n + 10) | O(n) | O(log n + 10) |
| X–Y aralığı (m sonuç) | O(log n + m) | O(n) | O(log n + m) |
| İlk 10, heap ile | O(n log 10) | O(n log 10) | O(n log 10) |
