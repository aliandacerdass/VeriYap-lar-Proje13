import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BosHeapHatasi, MinHeap, ilkKHeap } from '../src/heap/minHeap.js';
import { rastgeleUretec } from '../src/deney/veri.js';
import { beklenenSira } from './yardimci.js';

test('heap sıralı çıkarır', () => {
  const r = rastgeleUretec(13);
  const sayilar = Array.from({ length: 300 }, () => Math.floor(r() * 1000));
  const h = new MinHeap();
  sayilar.forEach((s) => h.ekle(s));
  assert.equal(h.length, 300);
  assert.equal(h.tepe(), Math.min(...sayilar));
  const cikan = Array.from({ length: 300 }, () => h.cikar());
  assert.deepEqual(cikan, [...sayilar].sort((a, b) => a - b));
});

test('heap değişmezi: ebeveyn her zaman çocuğundan önce', () => {
  const r = rastgeleUretec(5);
  const h = new MinHeap();
  for (let i = 0; i < 200; i++) h.ekle(Math.floor(r() * 50));
  const d = h.elemanlar();
  for (let i = 1; i < d.length; i++) assert.ok(d[(i - 1) >> 1] <= d[i]);
});

test('boş heap hata verir', () => {
  const h = new MinHeap();
  assert.throws(() => h.tepe(), BosHeapHatasi);
  assert.throws(() => h.cikar(), BosHeapHatasi);
});

test('degistir', () => {
  const h = new MinHeap();
  [5, 3, 8].forEach((s) => h.ekle(s));
  assert.equal(h.degistir(6), 3);
  assert.deepEqual([h.cikar(), h.cikar(), h.cikar()], [5, 6, 8]);
});

test('karşılaştırma fonksiyonu (max-heap gibi)', () => {
  const h = new MinHeap((a, b) => a > b);
  [4, 9, 1].forEach((s) => h.ekle(s));
  assert.equal(h.cikar(), 9);
});

test('ilkKHeap sıralama ile aynı sonucu verir (çok sayıda eşit puan)', () => {
  const r = rastgeleUretec(7);
  const kayitlar = Array.from({ length: 1000 }, (_, i) => ({ puan: Math.floor(r() * 100), oyuncu: i }));
  const { liste, heap } = ilkKHeap(kayitlar, 10);
  assert.deepEqual(liste, beklenenSira(kayitlar).slice(0, 10));
  assert.equal(heap.length, 10);
  assert.deepEqual(ilkKHeap(kayitlar.slice(0, 4), 10).liste, beklenenSira(kayitlar.slice(0, 4)));
});
