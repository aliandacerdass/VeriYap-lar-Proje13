/**
 * BST / AVL / Sıralı dizi karşılaştırma deneyi. Sorumlu: Üye 4.
 * Hem tarayıcıdaki "Deney" sekmesi hem de `npm run deney` bunu kullanır.
 */
import { YazilmadiHatasi } from '../ortak/arayuz.js';
import { BST } from '../agaclar/bst.js';
import { AVL } from '../agaclar/avl.js';
import { SiraliDizi } from '../alternatif/siraliDizi.js';
import { ilkKHeap } from '../heap/minHeap.js';
import { artanPuanlar, rastgelePuanlar } from './veri.js';

// Ortak şart 4: en az 100 ve 10.000 kayıt. Aradakiler grafik için.
export const N_DEGERLERI = [100, 500, 1000, 2000, 5000, 10000];
export const VERI_TURLERI = { artan: artanPuanlar, rastgele: rastgelePuanlar };
export const YAPILAR = [BST, AVL, SiraliDizi];
export const ALANLAR = [
  'yapi', 'veri', 'n', 'yukseklik', 'eklemeKarsilastirma', 'rotasyon',
  'kaydirma', 'eklemeMs', 'ortSiraSorguUs', 'ilk10AgacUs', 'ilk10HeapUs',
];

const simdi = () => performance.now();

/**
 * Tek ölçüm → ALANLAR'daki anahtarlarla bir nesne (yapi, veri, n hariç;
 * onları tumDeney ekler). Olmayan değerler için null yazın.
 *
 * TODO (Üye 4):
 *  1. const s = new Sinif(); simdi() ile tüm veriyi ekle → eklemeMs.
 *  2. s.yukseklik(), s.sayac.karsilastirma, s.sayac.rotasyon ?? null,
 *     s.sayac.kaydirma ?? null.
 *  3. 1000 rastgele kayıt için sira() süresinin ortalaması (mikrosaniye).
 *  4. İlk 10: s.ilkK(10) süresi ile ilkKHeap(veri, 10) süresi (µs).
 *     Çok kısa süreler için işlemi 100 kez tekrarlayıp ortalama alın.
 */
export function olc(Sinif, veri) {
  throw new YazilmadiHatasi('olc');
}

/** Tüm deneyi koşar; ilerleme(satir) her ölçümden sonra çağrılır. */
export function tumDeney(ilerleme = () => {}) {
  const satirlar = [];
  for (const n of N_DEGERLERI) {
    for (const [veriAdi, uret] of Object.entries(VERI_TURLERI)) {
      const veri = uret(n);
      for (const Sinif of YAPILAR) {
        const satir = { yapi: Sinif.ad, veri: veriAdi, n, ...olc(Sinif, veri) };
        satirlar.push(satir);
        ilerleme(satir);
      }
    }
  }
  return satirlar;
}

export function csvYap(satirlar) {
  return [ALANLAR.join(','), ...satirlar.map((s) => ALANLAR.map((a) => s[a] ?? '').join(','))].join('\n');
}
