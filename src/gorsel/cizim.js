/**
 * Ağaç ve dizi çizimleri. Hazır bir başlangıç; isteyen geliştirir
 * (ör. rotasyon animasyonu, yakınlaştırma).
 */

export const CIZIM_SINIRI = 200; // daha büyük ağaçlar çizilmez, sadece ölçülür

const kacis = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** In-order sırası (x) ve derinlik (y) ile yerleşim. İteratif. */
function yerlesim(kok) {
  const noktalar = [];
  const yigin = [];
  let d = kok;
  let derinlik = 0;
  let enDerin = 0;
  while (yigin.length || d) {
    while (d) {
      yigin.push([d, derinlik]);
      d = d.sol;
      derinlik++;
    }
    const [u, du] = yigin.pop();
    noktalar.push({ d: u, x: noktalar.length, y: du });
    if (du > enDerin) enDerin = du;
    d = u.sag;
    derinlik = du + 1;
  }
  return { noktalar, sutun: noktalar.length, satir: kok ? enDerin + 1 : 0 };
}

/**
 * svg içine ağacı çizer.
 * @param {SVGSVGElement} svg
 * @param {object|null} kok   Dugum
 * @param {object} secenek    { iz: Set<Dugum>, bulunan: Dugum|null, adet }
 */
export function agacCiz(svg, kok, { iz = new Set(), bulunan = null, adet = 0 } = {}) {
  const kap = svg.parentElement;
  kap.querySelector('.not')?.remove();
  if (!kok || adet > CIZIM_SINIRI) {
    svg.innerHTML = '';
    const not = document.createElement('div');
    not.className = 'not';
    not.textContent = kok ? `${adet} düğüm: çizim için çok büyük, ölçümler sürüyor.` : 'Ağaç boş.';
    kap.appendChild(not);
    return;
  }
  const W = svg.clientWidth;
  const H = svg.clientHeight;
  const { noktalar, sutun, satir } = yerlesim(kok);
  const pay = 24;
  const sw = (W - 2 * pay) / sutun;
  const sh = satir > 1 ? (H - 2 * pay - 14) / (satir - 1) : 0;
  const r = Math.max(3, Math.min(18, sw * 0.42, satir > 1 ? sh * 0.38 : 18));
  const konum = new Map();
  for (const n of noktalar) {
    konum.set(n.d, [pay + (n.x + 0.5) * sw, satir > 1 ? pay + n.y * sh : H / 2]);
  }
  let kenar = '';
  let dugum = '';
  for (const { d } of noktalar) {
    const [x, y] = konum.get(d);
    for (const c of [d.sol, d.sag]) {
      if (c) {
        const [cx, cy] = konum.get(c);
        kenar += `<line x1="${x}" y1="${y}" x2="${cx}" y2="${cy}"/>`;
      }
    }
    const sinif = d === bulunan ? 'dugum bulunan' : iz.has(d) ? 'dugum iz' : 'dugum';
    const bilgi = `oyuncu ${d.oyuncu} · ${d.puan} puan · boyut ${d.boyut}`;
    dugum += `<g class="${sinif}"><title>${kacis(bilgi)}</title><circle cx="${x}" cy="${y}" r="${r}"/>`;
    if (r >= 13) dugum += `<text x="${x}" y="${y}">${kacis(d.puan)}</text>`;
    if (r >= 15) dugum += `<text class="etiket" x="${x}" y="${y + r + 11}">#${kacis(d.oyuncu)} b${kacis(d.boyut)}</text>`;
    dugum += '</g>';
  }
  svg.innerHTML = kenar + dugum;
}

/** Dizi hücreleri: [{ust, alt, iz}] → .hucre öğeleri. */
export function hucreCiz(kap, hucreler, bosMetin) {
  kap.classList.toggle('bos', hucreler.length === 0);
  if (!hucreler.length) {
    kap.textContent = bosMetin;
    return;
  }
  kap.innerHTML = hucreler
    .map((h) => `<div class="hucre${h.iz ? ' iz' : ''}">${kacis(h.ust)}<small>${kacis(h.alt)}</small></div>`)
    .join('');
}
