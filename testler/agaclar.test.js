/** BST ve AVL için ortak testler. Her test iki ağaçta da koşar. */
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { BST } from '../src/agaclar/bst.js';
import { AVL } from '../src/agaclar/avl.js';
import { BulunamadiHatasi, GecersizSiraHatasi, ZatenVarHatasi } from '../src/ortak/arayuz.js';
import { artanPuanlar, rastgelePuanlar, rastgeleUretec } from '../src/deney/veri.js';
import { beklenenSira, dogrula, doldur } from './yardimci.js';

const k = (puan, oyuncu) => ({ puan, oyuncu });
const ORNEK = [k(50, 1), k(80, 2), k(30, 3), k(80, 4), k(10, 5), k(95, 6), k(60, 7), k(30, 8)];

for (const Agac of [BST, AVL]) {
  describe(Agac.ad, () => {
    test('boş ağaç', () => {
      const a = new Agac();
      assert.equal(a.adet, 0);
      assert.equal(a.yukseklik(), 0);
      assert.deepEqual(a.ilkK(10), []);
      assert.deepEqual(a.aralik(0, 100), []);
      assert.deepEqual(a.sirali(), []);
    });

    test('ekleme sonrası sıralı liste', () => {
      const a = doldur(new Agac(), ORNEK);
      dogrula(a);
      assert.deepEqual(a.sirali(), beklenenSira(ORNEK));
    });

    test('aynı kayıt iki kez eklenemez ve ağaç bozulmaz', () => {
      const a = doldur(new Agac(), ORNEK);
      assert.throws(() => a.ekle(50, 1), ZatenVarHatasi);
      dogrula(a);
    });

    test('sıra sorgusu (eşit puanlar dahil)', () => {
      const a = doldur(new Agac(), ORNEK);
      beklenenSira(ORNEK).forEach((e, i) => assert.equal(a.sira(e.puan, e.oyuncu), i + 1));
      assert.equal(a.sira(80, 2), 2); // eşit puanda küçük numara önde
      assert.equal(a.sira(80, 4), 3);
      assert.throws(() => a.sira(99, 99), BulunamadiHatasi);
    });

    test('k. oyuncu', () => {
      const a = doldur(new Agac(), ORNEK);
      beklenenSira(ORNEK).forEach((e, i) => assert.deepEqual(a.kinci(i + 1), e));
      assert.throws(() => a.kinci(0), GecersizSiraHatasi);
      assert.throws(() => a.kinci(ORNEK.length + 1), GecersizSiraHatasi);
    });

    test('ilk k', () => {
      const a = doldur(new Agac(), ORNEK);
      assert.deepEqual(a.ilkK(3), beklenenSira(ORNEK).slice(0, 3));
      assert.deepEqual(a.ilkK(100), beklenenSira(ORNEK));
    });

    test('aralık sorgusu, uçlar dahil', () => {
      const a = doldur(new Agac(), ORNEK);
      assert.deepEqual(a.aralik(30, 60), [k(60, 7), k(50, 1), k(30, 3), k(30, 8)]);
      assert.deepEqual(a.aralik(81, 94), []);
      assert.deepEqual(a.aralik(0, 1000), beklenenSira(ORNEK));
    });

    for (const [ad, silinen] of [['yaprak', k(10, 5)], ['iç düğüm', k(30, 3)], ['iki çocuklu', k(80, 2)], ['kök', k(50, 1)]]) {
      test(`silme: ${ad}`, () => {
        const a = doldur(new Agac(), ORNEK);
        a.sil(silinen.puan, silinen.oyuncu);
        dogrula(a);
        const kalan = ORNEK.filter((e) => e.oyuncu !== silinen.oyuncu);
        assert.deepEqual(a.sirali(), beklenenSira(kalan));
        assert.throws(() => a.sil(silinen.puan, silinen.oyuncu), BulunamadiHatasi);
      });
    }

    test('rastgele ekleme/silme, her adımda doğrulama', () => {
      const r = rastgeleUretec(13);
      const a = new Agac();
      const model = [];
      for (let adim = 0; adim < 600; adim++) {
        if (model.length && r() < 0.35) {
          const [e] = model.splice(Math.floor(r() * model.length), 1);
          a.sil(e.puan, e.oyuncu);
        } else {
          const e = k(Math.floor(r() * 200), adim);
          a.ekle(e.puan, e.oyuncu);
          model.push(e);
        }
        if (adim % 50 === 0) dogrula(a);
      }
      dogrula(a);
      const ref = beklenenSira(model);
      assert.deepEqual(a.sirali(), ref);
      for (let i = 0; i < ref.length; i += 7) assert.equal(a.sira(ref[i].puan, ref[i].oyuncu), i + 1);
    });
  });
}

describe('artan veride karşılaştırma (sayaç sözleşmesi)', () => {
  test('BST 10.000 artan kayıtta zincir olur', () => {
    const n = 10000;
    const a = doldur(new BST(), artanPuanlar(n));
    assert.equal(a.yukseklik(), n);
    assert.equal(a.sayac.karsilastirma, (n * (n - 1)) / 2);
    assert.equal(a.sira(10, 1), n); // döngüyle yazılmadıysa burada yığın taşar
    assert.equal(a.sira(10 * n, n), 1);
  });

  test('AVL 1.000 artan kayıtta dengeli kalır', () => {
    const a = doldur(new AVL(), artanPuanlar(1000));
    dogrula(a);
    assert.equal(a.yukseklik(), 10);
    assert.equal(a.sayac.karsilastirma, 8977);
    assert.equal(a.sayac.rotasyon, 990);
  });

  test('AVL 10.000 artan kayıt', () => {
    const a = doldur(new AVL(), artanPuanlar(10000));
    assert.equal(a.yukseklik(), 14);
    assert.ok(a.yukseklik() <= 1.44 * Math.log2(10002));
  });

  test('rastgele veride iki ağaç aynı sonucu verir', () => {
    const veri = rastgelePuanlar(500);
    const b = doldur(new BST(), veri);
    const v = doldur(new AVL(), veri);
    assert.deepEqual(b.sirali(), beklenenSira(veri));
    assert.deepEqual(v.sirali(), beklenenSira(veri));
  });
});
