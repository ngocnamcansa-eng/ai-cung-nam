/* Đổi nền sáng tối. Nạp ở đầu trang để không bị nháy màu. */
(function () {
  var goc = document.documentElement, KHOA = 'acn-mau';
  var toi = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
  function doc() { try { return localStorage.getItem(KHOA); } catch (e) { return null; } }
  function dat() { var d = doc(); goc.dataset.theme = d === 'light' || d === 'dark' ? d : (toi && toi.matches ? 'dark' : 'light'); }
  dat();
  if (toi && toi.addEventListener) toi.addEventListener('change', dat);
  document.addEventListener('click', function (e) {
    var nut = e.target.closest && e.target.closest('.doi-mau');
    if (!nut) return;
    var moi = goc.dataset.theme === 'dark' ? 'light' : 'dark';
    goc.dataset.theme = moi;
    try { localStorage.setItem(KHOA, moi); } catch (err) { /* máy chặn lưu thì chỉ đổi cho lần xem này */ }
  });
})();
