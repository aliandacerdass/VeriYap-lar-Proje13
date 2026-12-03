import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { BST } from '../src/agaclar/bst.js';
import { AVL } from '../src/agaclar/avl.js';
import { SiraliDizi } from '../src/alternatif/siraliDizi.js';
import { SiralamaTablosu } from '../src/tablo.js';
import { BulunamadiHatasi } from '../src/ortak/arayuz.js';

for (const Yapi of [BST, AVL, SiraliDizi]) {
  describe(`SiralamaTablosu + ${Yapi.ad}`, () => {
    test('puan güncelleme sırayı değiştirir', () => {
      const t = new SiralamaTablosu(new Yapi());
      [[1, 100], [2, 200], [3, 300]].forEach(([o, p]) => t.puanGuncelle(o, p));
      assert.equal(t.sira(1), 3);
      t.puanGuncelle(1, 500); // eski kayıt silinip yenisi eklenmeli
      assert.equal(t.sira(1), 1);
      assert.equal(t.sira(3), 2);
      assert.equal(t.yapi.adet, 3);
    });

    test('ilk 10: ağaç ve heap aynı listeyi verir', () => {
      const t = new SiralamaTablosu(new Yapi());
      for (let i = 1; i < 40; i++) t.puanGuncelle(i, (i * 37) % 50);
      assert.deepEqual(t.ilk10('agac'), t.ilk10('heap'));
      assert.equal(t.ilk10().length, 10);
      assert.ok(t.sonHeap);
    });

    test('aralık ve silme', () => {
      const t = new SiralamaTablosu(new Yapi());
      [[1, 10], [2, 20], [3, 30], [4, 40]].forEach(([o, p]) => t.puanGuncelle(o, p));
      assert.deepEqual(t.aralik(15, 35), [{ puan: 30, oyuncu: 3 }, { puan: 20, oyuncu: 2 }]);
      t.oyuncuSil(3);
      assert.deepEqual(t.aralik(15, 35), [{ puan: 20, oyuncu: 2 }]);
      assert.throws(() => t.sira(3), BulunamadiHatasi);
      assert.throws(() => t.oyuncuSil(3), BulunamadiHatasi);
    });
  });
}
