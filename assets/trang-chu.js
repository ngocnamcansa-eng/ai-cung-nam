/* Hình ở đầu trang: một lần giao việc, chạy lặp lại khi đang nhìn thấy */
(function () {
  var khung = document.getElementById('khung'), loi = document.getElementById('loi');
  if (!khung || !window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var chu = loi.textContent, viec = [].slice.call(khung.querySelectorAll('.viec li')), tep = khung.querySelector('.tep');
  var dangXem = false, dangChay = false;
  function doi(ms) { return new Promise(function (xong) { setTimeout(xong, ms); }); }
  async function chay() {
    if (dangChay) return;
    dangChay = true;
    while (dangXem) {
      loi.textContent = ''; tep.classList.remove('xong');
      viec.forEach(function (v) { v.className = ''; });
      for (var i = 1; i <= chu.length; i++) { loi.textContent = chu.slice(0, i); await doi(26); }
      await doi(350);
      for (var k = 0; k < viec.length; k++) { viec[k].className = 'dang'; await doi(950); viec[k].className = 'xong'; await doi(160); }
      tep.classList.add('xong');
      await doi(6500);
    }
    dangChay = false;
  }
  new IntersectionObserver(function (m) { dangXem = m[0].isIntersecting; if (dangXem) chay(); }, { threshold: .3 }).observe(khung);
})();
