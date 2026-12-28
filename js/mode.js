/* Đặt sáng hay tối trước khi trang hiện ra để buổi tối không loé trắng. Cùng cách tính với src/lib/mode.ts. */
(() => {
  const r = document.documentElement;
  const f = () => {
    let p = null;
    try { p = localStorage.getItem('tv:giao-dien'); } catch { /* trình duyệt chặn lưu: theo giờ */ }
    const h = new Date().getHours(), m = p === 'light' || p === 'dark' ? p : h >= 19 || h < 6 ? 'dark' : 'light';
    r.dataset.mode = m;
    r.style.colorScheme = m;
  };
  f();
  setInterval(f, 20000);
  addEventListener('storage', f);
})();
