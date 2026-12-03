/** Test yardımcıları. Hazır; değiştirmeden kullanın. */
import assert from 'node:assert/strict';
import { AVL } from '../src/agaclar/avl.js';
import { sirayaGore } from '../src/ortak/arayuz.js';

export function doldur(yapi, kayitlar) {
  for (const { puan, oyuncu } of kayitlar) yapi.ekle(puan, oyuncu);
  return yapi;
}

/** Referans: JS sort ile liderden sonuncuya. */
export function beklenenSira(kayitlar) {
  return [...kayitlar]
    .sort((a, b) => sirayaGore(a.puan, a.oyuncu, b.puan, b.oyuncu))
    .map(({ puan, oyuncu }) => ({ puan, oyuncu }));
}

/**
 * Ağacın değişmezlerini baştan sayarak kontrol eder (iteratif):
 *  - in-order gezinti sıralama anahtarına göre kesin artan
 *  - her düğümün boyut alanı gerçek alt ağaç boyutu
 *  - adet doğru
 *  - AVL ise: yukseklik alanları doğru, her düğümde |denge| <= 1
 */
export function dogrula(agac) {
  const boy = new Map();
  const yuk = new Map();
  const yigin = agac.kok ? [[agac.kok, false]] : [];
  while (yigin.length) {
    const [d, bitti] = yigin.pop();
    if (!bitti) {
      yigin.push([d, true]);
      if (d.sol) yigin.push([d.sol, false]);
      if (d.sag) yigin.push([d.sag, false]);
      continue;
    }
    const sb = d.sol ? boy.get(d.sol) : 0;
    const gb = d.sag ? boy.get(d.sag) : 0;
    const sy = d.sol ? yuk.get(d.sol) : 0;
    const gy = d.sag ? yuk.get(d.sag) : 0;
    boy.set(d, sb + gb + 1);
    yuk.set(d, Math.max(sy, gy) + 1);
    assert.equal(d.boyut, sb + gb + 1, `oyuncu ${d.oyuncu}: boyut alanı yanlış`);
    if (agac instanceof AVL) {
      assert.equal(d.yukseklik, Math.max(sy, gy) + 1, `oyuncu ${d.oyuncu}: yukseklik alanı yanlış`);
      assert.ok(Math.abs(sy - gy) <= 1, `oyuncu ${d.oyuncu}: AVL dengesi bozuk (${sy} - ${gy})`);
    }
  }
  const sira = [];
  const st = [];
  let d = agac.kok;
  while (st.length || d) {
    while (d) {
      st.push(d);
      d = d.sol;
    }
    d = st.pop();
    sira.push(d);
    d = d.sag;
  }
  for (let i = 1; i < sira.length; i++) {
    const a = sira[i - 1];
    const b = sira[i];
    assert.equal(sirayaGore(a.puan, a.oyuncu, b.puan, b.oyuncu), -1, 'in-order sırası bozuk');
  }
  assert.equal(sira.length, agac.adet, 'adet yanlış');
}
