/** Deney ve testler için veri üretimi. Hazır; değiştirmeden kullanın. */

/** [{puan:10, oyuncu:1}, {puan:20, oyuncu:2}, ...] — her yeni puan öncekilerden büyük. */
export function artanPuanlar(n) {
  return Array.from({ length: n }, (_, i) => ({ puan: 10 * (i + 1), oyuncu: i + 1 }));
}

/** Tekrarlanabilir sözde rastgele sayı üreteci (Park–Miller). [0, 1) döndürür. */
export function rastgeleUretec(tohum = 13) {
  let s = tohum % 2147483647 || 1;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

/** Aynı kayıtlar karışık sırada (kontrol deneyi). */
export function rastgelePuanlar(n, tohum = 13) {
  const veri = artanPuanlar(n);
  const r = rastgeleUretec(tohum);
  for (let i = veri.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [veri[i], veri[j]] = [veri[j], veri[i]];
  }
  return veri;
}
