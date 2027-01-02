/* Kho câu hỏi LaTeX (ex_test) soạn sẵn: nạp js/kho/cau.js khi cần, hình TikZ vẽ sẵn bằng LaTeX thật nạp theo từng bài. */
(() => {
  const goc = self.__B || '', dang = {}, cho = {}, goi = [], hoc = {};
  let de = null, cau = null, du = null;
  const file = u => dang[u] ??= new Promise((ok, loi) => {
    const s = document.createElement('script');
    s.src = goc + 'js/kho/' + u; s.onload = ok; s.onerror = () => { delete dang[u]; s.remove(); loi(Error('Chưa tải được kho câu hỏi')); };
    document.body.append(s);
  });
  const khoa = s => {
    s = s.replace(/\s+/g, '');
    let a = 0xdeadbeef, b = 0x41c6ce57;
    for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); }
    a = Math.imul(a ^ a >>> 16, 2246822507) ^ Math.imul(b ^ b >>> 13, 3266489909);
    b = Math.imul(b ^ b >>> 16, 2246822507) ^ Math.imul(a ^ a >>> 13, 3266489909);
    return (b >>> 0).toString(36).padStart(7, '0') + (a >>> 0).toString(36).padStart(7, '0');
  };
  const nho = new Map(), ma = s => { let k = nho.get(s); if (!k) { k = khoa(s); nho.size > 3000 && nho.clear(); nho.set(s, k); } return k; };
  const K = self.__KHO = {
    /* c14 đưa hai mảng đề và câu của app vào đây */
    gan(exams, questions) { de = exams; cau = questions; if (du) gop(); },
    cauToi(d) { du = d; d.q = d.q.map(q => ({ ...q, level: 'high', lang: 'vi', grade: Number(q.chapter.split('-')[0]), sach: 1 })); if (de) gop(); },
    async nap() { if (!du) try { await file('cau.js'); } catch { } if (du && !K.sua && K.docSua) { K.sua = {}; try { K.apSua(await K.docSua()); } catch { } } },
    /* lộ trình tự học của một chương: js/kho/hoc-<chương>.js */
    hocToi(c, d) { hoc[c] = d; },
    async hoc(c) { await K.nap(); if (!du?.hoc?.includes(c)) return null; if (!hoc[c]) await file(`hoc-${c}.js`); return hoc[c]; },
    coHoc: c => !!du?.hoc?.includes(c),
    get q() { return du ? du.q : []; },
    get bai() { return du ? du.bai : {}; },
    /* phần thầy cô sửa hay xoá trên máy này */
    apSua(o) { K.sua = o || {}; for (const q of K.q) if (q.id in K.sua) { const s = K.sua[q.id]; s ? Object.assign(q, s, { id: q.id, an: 0 }) : q.an = 1; } },
    hinhToi(i, g) { goi[i] = g; },
    co: s => !!(du && du.hinh[ma(s)]),
    hinh(s) {
      const k = ma(s), h = du && du.hinh[k];
      if (!h) return null;
      const v = goi[h[0]]?.[k];
      return { w: h[1], h: h[2], src: v ? v[0] === '<' ? 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(v) : v : '', tai: () => file(`h${h[0]}.js`) };
    },
  };
  function gop() { if (cau.length && cau.at(-1).sach) return; cau.push(...du.q); de.push(...du.e); }
  if (document.readyState === 'complete') K.nap(); else addEventListener('load', () => setTimeout(K.nap, 300));
})();
