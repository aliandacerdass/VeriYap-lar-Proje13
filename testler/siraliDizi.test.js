/** Alternatif yapı: sıralı dizi ağaçlarla aynı cevapları vermeli. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SiraliDizi } from '../src/alternatif/siraliDizi.js';
import { BulunamadiHatasi, GecersizSiraHatasi, ZatenVarHatasi } from '../src/ortak/arayuz.js';
import { artanPuanlar, rastgelePuanlar } from '../src/deney/veri.js';
import { beklenenSira, doldur } from './yardimci.js';

test('sorgular sıralama ile tutarlı', () => {
  const veri = rastgelePuanlar(300);
  const s = doldur(new SiraliDizi(), veri);
  const ref = beklenenSira(veri);
  assert.deepEqual(s.sirali(), ref);
  assert.deepEqual(s.ilkK(10), ref.slice(0, 10));
  ref.forEach((e, i) => {
    assert.equal(s.sira(e.puan, e.oyuncu), i + 1);
    assert.deepEqual(s.kinci(i + 1), e);
  });
  assert.deepEqual(s.aralik(1000, 1500), ref.filter((e) => e.puan >= 1000 && e.puan <= 1500));
});

test('hatalar', () => {
  const s = doldur(new SiraliDizi(), artanPuanlar(5));
  assert.throws(() => s.ekle(10, 1), ZatenVarHatasi);
  assert.throws(() => s.sil(999, 9), BulunamadiHatasi);
  assert.throws(() => s.sira(999, 9), BulunamadiHatasi);
  assert.throws(() => s.kinci(6), GecersizSiraHatasi);
  s.sil(30, 3);
  assert.equal(s.adet, 4);
});

test('artan veride her ekleme tüm diziyi kaydırır', () => {
  const n = 1000;
  const s = doldur(new SiraliDizi(), artanPuanlar(n));
  assert.equal(s.sayac.kaydirma, (n * (n - 1)) / 2);
});
