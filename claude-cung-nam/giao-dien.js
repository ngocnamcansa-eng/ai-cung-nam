/* Giao diện khóa Claude cùng Nam: chuyển trang, chế độ đọc, chế độ trình chiếu, chép lệnh.
   Chữ nằm hết ở noi-dung.js. */
(function () {
  'use strict';
  var C = window.CAU, K = window.KHOA, BAI = window.BAI, LN = window.LOI_NHAN, BT = window.BAI_TAP, LENH = window.LENH;
  function $(s, g) { return (g || document).querySelector(s); }
  function $$(s, g) { return Array.prototype.slice.call((g || document).querySelectorAll(s)); }
  var chinh = $('#noi-dung'), ben = $('#ben'), san = $('#san'), ngan = $('#ngan'), hopPhim = $('#phim'), bao = $('#bao');
  var itDong = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- Lưu trên máy người xem ---------- */
  function doc(k) { try { return localStorage.getItem('ccn-' + k); } catch (e) { return null; } }
  function ghi(k, v) { try { localStorage.setItem('ccn-' + k, v); } catch (e) { /* máy chặn lưu thì thôi */ } }
  var daHoc = {};
  try { daHoc = JSON.parse(doc('da-hoc') || '{}') || {}; } catch (e) { daHoc = {}; }

  /* ---------- Tra cứu ---------- */
  function bai(ma) { return BAI.filter(function (b) { return b.ma === ma; })[0]; }
  function baiTap(ma) { return BT.filter(function (b) { return b.ma === ma; })[0]; }
  function lenh(c) { return LENH.filter(function (l) { return l.c === c; })[0]; }
  function soBai(b) { return +b.ma.slice(1); }
  function giay(m) { return m.split(':').reduce(function (a, x) { return a * 60 + +x; }, 0); }
  function lap(ds, f) { return (ds || []).map(f).join(''); }
  function tach(s) { return s.replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); }

  /* ---------- Các khối nội dung ---------- */
  function theLenh(ma) {
    var l = LN[ma], p = /^P\d/.test(ma);
    return '<div class="lenh" data-lenh="' + ma + '"><div class="lenh-dau">' + (p ? '<small>' + ma + '</small>' : '') + '<b>' + C(l.ten) + '</b><button type="button" class="chep" data-chep="' + ma + '"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg><span>Chép</span></button></div><pre>' +
      tach(l.t).replace(/\[[^\]\n]+\]/g, '<mark>$&</mark>') + '</pre></div>';
  }
  function hangGo(l) {
    return '<li>' + (l.ui ? '<kbd>' + tach(l.c) + '</kbd>' : '<code>' + tach(l.c) + '</code>') + '<span>' + (l.phu ? '<em>' + tach(l.phu) + '</em> ' : '') + tach(l.t) + '.</span>' +
      (l.ui ? '' : '<button type="button" class="chep nho-chep" data-chep-go="' + tach(l.c) + '" aria-label="Chép lệnh ' + tach(l.c) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg></button>') + '</li>';
  }
  function theBT(ma, chieu, capH) {
    var t = baiTap(ma), h = capH || 'h3';
    return '<article class="bt" id="' + (chieu ? 'c-' : '') + t.ma + '"><p class="bt-nhan">' + t.kieu + ' · ' + (t.hien || t.ma) + ' · ' + (t.noi === 'lop' ? 'tại lớp' : 'ở nhà') + '</p><' + h + '>' + C(t.ten) + '</' + h + '><p>' + C(t.t) + '</p>' +
      (t.buoc ? '<ol class="bt-buoc">' + lap(t.buoc, function (b) { return '<li><b>' + C(b.ten) + '</b><p>' + C(b.t) + '</p>' + (chieu ? '' : lap(b.lenh, theLenh)) + '</li>'; }) + '</ol>' : '') +
      (chieu ? lap((t.lenh || []).slice(0, 1), theLenh) : lap(t.lenh, theLenh)) +
      (!chieu && t.ket ? '<div class="ket"><b>Khi bị kẹt</b>' + lap(t.ket, function (k) { return '<p>' + C(k) + '</p>'; }) + lap(t.lenhKet, theLenh) + '</div>' : '') + '</article>';
  }
  function cot(d) {
    return (d.nhan ? '<small>' + C(d.nhan) + '</small>' : '') + '<b>' + C(d.ten) + '</b>' + (d.ds && d.ds.length ? '<ul>' + lap(d.ds, function (x) { return '<li>' + C(x) + '</li>'; }) + '</ul>' : '');
  }
  /* Trả về {html, n}: n là số bước khi trình chiếu */
  function khoi(k, chieu) {
    var n = 1, h = '', b = function (i) { return ' data-b="' + i + '"'; };
    switch (k.k) {
      case 'doc': h = '<p class="doan">' + C(k.t) + '</p>'; break;
      case 'tieu': n = 0; h = '<h3 class="tieu">' + C(k.t) + '</h3>'; break;
      case 'chot': h = '<p class="chot">' + C(k.t) + '</p>'; break;
      case 'luu': h = '<div class="luu"><b>' + C(k.nhan) + '</b><p>' + C(k.t) + '</p></div>'; break;
      case 'y': n = k.ds.length; h = '<' + (k.so ? 'ol' : 'ul') + ' class="y' + (k.so ? ' so' : '') + (k.cot ? ' hai' : '') + '">' + lap(k.ds, function (t, i) { return '<li' + b(i + 1) + '><span>' + C(t) + '</span></li>'; }) + '</' + (k.so ? 'ol' : 'ul') + '>'; break;
      case 'the': n = k.ds.length; h = '<div class="the c' + k.cot + (k.so ? ' danh-so' : '') + '">' + lap(k.ds, function (d, i) {
        return '<div class="' + (d.nhanManh ? 'manh' : '') + '"' + b(i + 1) + '>' + (k.so ? '<i>' + (i + 1) + '</i>' : '') + (d.nhan ? '<small>' + C(d.nhan) + '</small>' : '') + '<b>' + C(d.ten) + '</b><p>' + C(d.t) + '</p></div>'; }) + '</div>'; break;
      case 'bang': n = k.hang.length; h = '<div class="bang c' + k.dau.length + '" role="table"><div class="bang-dau" role="row">' + lap(k.dau, function (t) { return '<span role="columnheader">' + C(t) + '</span>'; }) + '</div>' + lap(k.hang, function (r, i) {
        return '<div role="row"' + b(i + 1) + '>' + lap(r, function (o, j) { return '<span role="cell"' + (j && k.dau.length > 2 ? ' data-cot="' + tach(k.dau[j]) + '"' : '') + '>' + C(o) + '</span>'; }) + '</div>'; }) + '</div>'; break;
      case 'doi': n = 2; h = '<div class="doi' + (k.gon ? ' gon' : '') + '">' + lap([k.trai, k.phai], function (d, i) { return '<div class="' + (d.nhanManh ? 'manh' : '') + (d.xau ? 'xau' : '') + '"' + b(i + 1) + '>' + cot(d) + '</div>'; }) + '</div>'; break;
      case 'anhdoi': n = 2; h = '<div class="anhdoi">' + lap([k.trai, k.phai], function (d, i) { return '<figure' + b(i + 1) + '><a href="' + d.src + '" target="_blank" rel="noopener"><img src="' + d.src + '" width="1600" height="1000" alt="' + tach(d.alt) + '"></a><figcaption><b>' + C(d.nhan) + '</b> ' + C(d.t) + '</figcaption></figure>'; }) + '</div>'; break;
      case 'lenh': h = theLenh(k.ma); break;
      case 'go': h = '<ul class="go">' + lap(k.ds, function (c) { return hangGo(lenh(c)); }) + '</ul>'; break;
      case 'bt': n = k.ds.length; h = '<div class="nhom-bt">' + lap(k.ds, function (m, i) { return '<div' + b(i + 1) + '>' + theBT(m, chieu) + '</div>'; }) + '</div>'; break;
      case 'sodo':
        var v = window.SODO.ve(k); n = v.n;
        h = '<div class="sd-hinh" role="img" aria-label="Sơ đồ minh họa">' + v.html + '</div>' + (k.chu ? '<ol class="sd-chu">' + lap(k.chu, function (t, i) {
          return '<li data-chu="' + (i + 1) + '">' + (chieu ? '<span>' + C(t) + '</span>' : '<button type="button" data-toi="' + (i + 1) + '"><i>' + (i + 1) + '</i><span>' + C(t) + '</span></button>') + '</li>'; }) + '</ol>' : '') +
          (chieu ? '' : '<button type="button" class="sd-lai" data-lai>Xem lại từ đầu</button>');
        break;
    }
    return { html: h, n: n };
  }
  function boKhoi(k, chieu, vt) {
    var r = khoi(k, chieu);
    return { n: r.n, html: '<div class="k k-' + k.k + (k.k === 'sodo' ? ' sd-' + k.ten : '') + '" data-n="' + r.n + '"' + (chieu ? ' data-tu="' + vt + '"' : '') + '>' + r.html + '</div>' };
  }

  /* ---------- Mục lục ---------- */
  function mucLuc(dang) {
    var xong = BAI.filter(function (b) { return daHoc[b.ma]; }).length;
    return '<p class="ml-td"><span>Đã học ' + xong + '/' + BAI.length + ' bài</span><i style="--p:' + xong / BAI.length + '"></i></p>' + lap(K.phan, function (p) {
      return '<div class="ml-phan"><p>' + p.so + '. ' + C(p.ten) + '</p><ol>' + lap(BAI.filter(function (b) { return b.phan === p.so; }), function (b) {
        return '<li><a href="#/' + b.ma + '"' + (dang === b.ma ? ' aria-current="page"' : '') + (daHoc[b.ma] ? ' class="xong"' : '') + '><span>' + ('0' + soBai(b)).slice(-2) + '</span>' + C(b.ngan) + (daHoc[b.ma] ? '<em class="an-mat">, đã học</em>' : '') + '</a></li>'; }) + '</ol></div>'; }) +
      '<div class="ml-phan"><p>Tra nhanh</p><ol><li><a href="#/bai-tap"' + (dang === 'bai-tap' ? ' aria-current="page"' : '') + '>Bài tập</a></li><li><a href="#/bang-lenh"' + (dang === 'bang-lenh' ? ' aria-current="page"' : '') + '>Bảng lệnh</a></li></ol></div>';
  }

  /* ---------- Trang mở đầu ---------- */
  function trangDau() {
    var tiep = BAI.filter(function (b) { return !daHoc[b.ma]; })[0] || BAI[0], batDau = tiep === BAI[0];
    var h = '<div class="dau-khoa"><section class="mo-dau"><div><p class="nho">Khóa học · 7 phần · 19 bài</p><h1 class="to ten-dai" tabindex="-1">AI agent và <span class="but">bộ não thứ 2</span> ứng dụng trong doanh nghiệp</h1><p class="mo-dau-y">' + C(K.gioiThieu) + '</p><p class="mo-dau-nut"><a class="nut nut-chinh" href="#/' + tiep.ma + '">' + (batDau ? 'Bắt đầu bài 1' : 'Học tiếp bài ' + soBai(tiep)) + '</a><a class="nut nut-phu" href="#/bai-tap">Xem bài tập</a></p></div>' +
      '<div class="nen-toi mo-dau-hinh" aria-hidden="true">' + window.SODO.ve({ ten: 'vong', nut: ['Giao việc', 'Claude làm', 'Kiểm lại', 'Giữ cách tốt'], giua: 'Lần sau dùng tiếp', chu: ['', '', '', ''] }).html + '</div></section>';
    h += '<section aria-labelledby="t-lam"><h2 class="to" id="t-lam">Học xong bạn có gì</h2><div class="ba-viec">' + lap(K.lamDuoc, function (v) { return '<a href="#/' + v.bai + '"><small>' + v.nhan + ' · Bài ' + +v.bai.slice(1) + '</small><b>' + C(v.ten) + '</b><span>' + C(v.t) + '</span></a>'; }) + '</div></section>';
    h += '<section aria-labelledby="t-bai"><h2 class="to" id="t-bai">Các bài học</h2><div class="cac-phan">' + lap(K.phan, function (p) {
      return '<div class="phan-khoa"><div><p class="nho">Phần ' + p.so + '</p><h3>' + C(p.ten) + '</h3><p>' + C(p.t) + '</p></div><ol>' + lap(BAI.filter(function (b) { return b.phan === p.so; }), function (b) {
        return '<li><a href="#/' + b.ma + '"' + (daHoc[b.ma] ? ' class="xong"' : '') + '><span class="s">' + ('0' + soBai(b)).slice(-2) + '</span><span class="t"><b>' + C(b.ten) + '</b><small>' + C(b.mota) + '</small></span><span class="p">' + (daHoc[b.ma] ? 'Đã học' : b.phut + ' phút') + '</span></a></li>'; }) + '</ol></div>'; }) + '</div></section>';
    h += '<section aria-labelledby="t-cb"><h2 class="to" id="t-cb">Chuẩn bị trước buổi học</h2><ol class="chuan-bi">' + lap(K.chuanBi, function (c) { return '<li><b>' + C(c.ten) + '</b><p>' + C(c.t) + '</p></li>'; }) + '</ol></section></div>';
    return h;
  }

  /* ---------- Trang một bài ---------- */
  function hinhTT(h) { return '<img class="minh-hoa" src="../assets/minh-hoa/' + h.ma + '.jpg" width="800" height="800" alt="' + tach(h.alt) + '">'; }
  function trangBai(b) {
    var i = BAI.indexOf(b), tr = BAI[i - 1], sau = BAI[i + 1];
    var h = '<article class="bai"><header class="bai-dau"><p class="nho">Bài ' + soBai(b) + ' · ' + C(b.nhan) + '</p><h1 class="to" tabindex="-1">' + C(b.ten) + '</h1><p class="bai-mota">' + C(b.mota) + '</p><p class="bai-phu"><button type="button" class="nut nut-phu" data-lam="chieu"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v4M8 20h8"/></svg>Trình chiếu</button><span>Khoảng ' + b.phut + ' phút trên lớp</span></p></header>';
    h += lap(b.trang, function (t, j) {
      var ds = t.khoi.filter(function (k) { return k.chi !== 'san'; }), tt = t.kieu === 'tt';
      return '<section class="trang-bai' + (tt ? ' tt' : '') + '" id="trang-' + (j + 1) + '" aria-labelledby="de-' + (j + 1) + '">' + '<div class="de"><h2 class="to" id="de-' + (j + 1) + '" tabindex="-1">' + C(t.de) + '</h2>' + (t.hinh ? hinhTT(t.hinh) : '') + '</div>' + lap(ds, function (k) { return boKhoi(k, false).html; }) + (tt ? '<p class="theo">Theo thầy Đoàn Anh Tuấn</p>' : '') + '</section>';
    });
    h += '<p class="nguon-bai">Xem bản gốc: <a href="https://nhatanh.ai/claude-zero/#/' + b.ma + '" target="_blank" rel="noopener">bài ' + soBai(b) + ' trên trang của Nhật Anh</a>, hoặc <a href="https://youtu.be/8OYWaTK-wRU?t=' + giay(b.video) + '" target="_blank" rel="noopener">video của Nhật Anh từ phút ' + b.video + '</a>.</p>';
    h += '<p class="hoc-xong"><button type="button" class="nut ' + (daHoc[b.ma] ? 'nut-phu' : 'nut-chinh') + '" data-lam="dahoc" aria-pressed="' + !!daHoc[b.ma] + '">' + (daHoc[b.ma] ? 'Đã học, bỏ đánh dấu' : 'Đánh dấu đã học') + '</button></p>';
    h += '<nav class="truoc-sau" aria-label="Bài trước, bài sau">' + (tr ? '<a href="#/' + tr.ma + '"><small>Bài trước</small><b>' + C(tr.ngan) + '</b></a>' : '<span></span>') + (sau ? '<a class="sau" href="#/' + sau.ma + '"><small>Bài sau</small><b>' + C(sau.ngan) + '</b></a>' : '<a class="sau" href="#/bai-tap"><small>Tiếp theo</small><b>Bài tập ở nhà</b></a>') + '</nav></article>';
    return h;
  }

  /* ---------- Trang bài tập, bảng lệnh ---------- */
  function trangBaiTap() {
    function nhom(noi) {
      return lap(BAI, function (b) {
        var ds = BT.filter(function (t) { return t.noi === noi && t.bai === b.ma; });
        return ds.length ? '<section class="nhom-bai"><h3><a href="#/' + b.ma + '">Bài ' + soBai(b) + '. ' + C(b.ngan) + '</a></h3>' + lap(ds, function (t) { return theBT(t.ma, false, 'h4'); }) + '</section>' : '';
      });
    }
    var n1 = BT.filter(function (t) { return t.noi === 'lop'; }).length;
    return '<article class="bai"><header class="bai-dau"><p class="nho">Thực hành</p><h1 class="to" tabindex="-1">Bài tập</h1><p class="bai-mota">' + n1 + ' bài làm tại lớp, ' + (BT.length - n1) + ' bài làm ở nhà. Chưa kịp bài nào trên lớp thì về nhà làm tiếp.</p><p class="bai-phu"><a class="nut nut-phu" href="#/bai-tap/nha">Tới phần bài về nhà</a></p></header>' +
      '<section class="trang-bai"><h2 class="to" tabindex="-1">Làm <span class="but">tại lớp</span></h2>' + nhom('lop') + '</section><section class="trang-bai" id="trang-nha"><h2 class="to" tabindex="-1">Làm <span class="but">ở nhà</span></h2>' + nhom('nha') + '</section></article>';
  }
  function trangLenh() {
    var ma = Object.keys(LN);
    function nhom(ui) { return '<ul class="go">' + lap(LENH.filter(function (l) { return !!l.ui === ui; }), hangGo) + '</ul>'; }
    return '<article class="bai bang-lenh"><header class="bai-dau"><p class="nho">Tra nhanh</p><h1 class="to" tabindex="-1">Bảng lệnh</h1><p class="bai-mota">Mọi lời nhắn và lệnh gõ trong khóa, bấm Chép là dán được ngay. Chỗ nằm trong [ngoặc vuông] thì thay bằng việc của bạn.</p><p class="tim"><label for="tim">Tìm trong bảng</label><input id="tim" type="search" placeholder="Ví dụ: biên bản, skill, /clear" autocomplete="off"></p><p class="khong-co" hidden>Không có lệnh nào khớp. Thử một từ ngắn hơn.</p></header>' +
      '<section class="trang-bai"><h2 class="to" tabindex="-1">Lời nhắn <span class="but">để dán</span></h2>' + lap(BAI, function (b) {
        var ds = ma.filter(function (m) { return LN[m].bai === b.ma; });
        return ds.length ? '<section class="nhom-bai"><h3><a href="#/' + b.ma + '">Bài ' + soBai(b) + '. ' + C(b.ngan) + '</a></h3>' + lap(ds, theLenh) + '</section>' : ''; }) + '</section>' +
      '<section class="trang-bai" id="trang-go"><h2 class="to" tabindex="-1">Lệnh <span class="but">gõ trong ô chat</span></h2>' + nhom(false) + '</section>' +
      '<section class="trang-bai"><h2 class="to" tabindex="-1">Phím tắt và <span class="but">chỗ bấm</span></h2>' + nhom(true) + '</section></article>';
  }
  function khongDau(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd'); }
  function locLenh(q) {
    q = khongDau(q.trim());
    var con = 0;
    $$('.lenh, .go li', chinh).forEach(function (e) { var co = !q || khongDau(e.textContent).indexOf(q) >= 0; e.hidden = !co; if (co) con++; });
    $$('.nhom-bai, .trang-bai', chinh).forEach(function (e) { e.hidden = !$('.lenh:not([hidden]), .go li:not([hidden])', e); });
    $('.khong-co', chinh).hidden = con > 0;
  }

  /* ---------- Sơ đồ khi đọc: tự chạy lúc cuộn tới ---------- */
  var hen = [];
  function dat(g, b) {
    window.SODO.toi(g, b);
    $$('.sd-chu li', g).forEach(function (l) { var n = +l.dataset.chu; l.classList.toggle('dang', n === b); l.classList.toggle('qua', n < b); });
  }
  function dung(g) { if (g._h) { clearInterval(g._h); g._h = 0; } }
  function chay(g) {
    dung(g);
    var n = +g.dataset.n, i = 1;
    if (itDong.matches) { dat(g, n); return; }
    dat(g, 1);
    g._h = setInterval(function () { if (++i > n || !g.isConnected) { dung(g); return; } dat(g, i); }, $('.sd-chu', g) ? 1900 : 1000);
  }
  function batSoDo() {
    hen.forEach(function (o) { o.disconnect(); }); hen = [];
    var o = new IntersectionObserver(function (ds) { ds.forEach(function (d) { if (d.isIntersecting) { o.unobserve(d.target); chay(d.target); } }); }, { threshold: .35 });
    hen.push(o);
    $$('.k-sodo', chinh).forEach(function (g) { dat(g, itDong.matches ? +g.dataset.n : 0); o.observe(g); });
  }

  /* ---------- Trình chiếu ---------- */
  var S = null; // {b, t, buoc, tong}
  function veSan(b, soTrang, buoc) {
    var t = b.trang[soTrang - 1], vt = 1, tt = t.kieu === 'tt';
    var ds = t.khoi.filter(function (k) { return k.k !== 'doc' && k.san !== false; });
    var than = lap(ds, function (k) { var r = boKhoi(k, true, vt); vt += r.n; return r.html; });
    san.classList.toggle('tt', tt); san.classList.toggle('nen-toi', !tt);
    san.innerHTML = '<div class="san-khung"><div class="san-trang' + (t.hinh ? ' co-hinh' : '') + '"><p class="nho">Bài ' + soBai(b) + ' · ' + C(b.nhan) + '</p><h1 class="to" tabindex="-1">' + C(t.de) + '</h1><div class="san-than"><div class="san-trong s' + ds.length + '">' + than + '</div></div>' +
      (t.hinh ? '<img class="san-hinh" src="../assets/minh-hoa/' + t.hinh.ma + '.jpg" alt="' + tach(t.hinh.alt) + '">' : '') +
      '<p class="san-chan"><span>' + (tt ? 'Theo thầy Đoàn Anh Tuấn' : '') + '</span><span>AI agent và bộ não thứ 2 · Bài ' + ('0' + soBai(b)).slice(-2) + ' · ' + soTrang + '/' + b.trang.length + '</span></p></div></div><div class="san-td" aria-hidden="true">' + lap(b.trang, function (_, i) { return '<i class="' + (i < soTrang - 1 ? 'qua' : i === soTrang - 1 ? 'dang' : '') + '"></i>'; }) + '</div>' +
      '<div class="san-nut">' + lap([['lui', 'Lùi', 'M15 5l-7 7 7 7'], ['toi', 'Tiếp', 'M9 5l7 7-7 7'], ['mucluc', 'Mục lục (Esc)', 'M4 7h16M4 12h16M4 17h10'], ['chep', 'Chép lệnh (C)', 'M9 9h10v11H9zM15 9V5H5v11h4'], ['toan', 'Toàn màn hình (F)', 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5'], ['doc', 'Chuyển sang đọc', 'M5 4h14v16H5zM9 9h6M9 13h6'], ['phim', 'Phím tắt (?)', 'M9.5 9a2.5 2.5 0 1 1 3.6 2.2c-.8.5-1.1 1-1.1 2M12 17v.1']], function (n) { return '<button type="button" data-lam="' + n[0] + '" aria-label="' + n[1] + '" title="' + n[1] + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + n[2] + '"/></svg></button>'; }) + '</div><div class="san-den" hidden></div>';
    S = { b: b, t: soTrang, buoc: 1, tong: Math.max(1, vt - 1) };
    san.hidden = false; document.documentElement.classList.add('dang-chieu');
    coGian(); vua(); datBuoc(buoc === 'het' ? S.tong : 1);
    $$('img', san).forEach(function (m) { if (!m.complete) m.addEventListener('load', vua); });
    $('h1', san).focus({ preventScroll: true });
  }
  function datBuoc(n) {
    S.buoc = Math.max(1, Math.min(S.tong, n));
    $$('.san-trong > .k', san).forEach(function (k) {
      var tu = +k.dataset.tu, so = +k.dataset.n, tai = so === 0 ? (S.buoc >= tu ? 1 : 0) : Math.max(0, Math.min(so, S.buoc - tu + 1));
      k.classList.toggle('co', tai > 0); k.classList.toggle('moi', S.buoc >= tu && S.buoc < tu + Math.max(1, so));
      dat(k, tai);
    });
    var t = $('.san-td i.dang', san); if (t) t.style.setProperty('--p', S.buoc / S.tong);
  }
  function coGian() {
    var k = $('.san-khung', san); if (!k) return;
    var w = window.innerWidth, h = window.innerHeight, s = Math.min(w / 1920, h / 1080);
    k.style.transform = 'translate(' + (w - 1920 * s) / 2 + 'px,' + (h - 1080 * s) / 2 + 'px) scale(' + s + ')';
  }
  function vua() { // chỉnh cỡ chữ để nội dung lấp vừa khung, không tràn
    var th = $('.san-than', san), tr = $('.san-trong', san); if (!th) return;
    for (var k = 1.22; k > .44; k -= .03) { th.style.setProperty('--k', k.toFixed(2)); if (tr.offsetHeight <= th.clientHeight && tr.scrollWidth <= th.clientWidth + 1) break; }
  }
  function toi() {
    if (S.buoc < S.tong) return datBuoc(S.buoc + 1);
    if (S.t < S.b.trang.length) return den('#/trinh-chieu/' + S.b.ma + '/' + (S.t + 1));
    var s = BAI[BAI.indexOf(S.b) + 1];
    if (s) den('#/trinh-chieu/' + s.ma + '/1'); else noi('Hết khóa học rồi.');
  }
  function lui() {
    if (S.buoc > 1) return datBuoc(S.buoc - 1);
    if (S.t > 1) return den('#/trinh-chieu/' + S.b.ma + '/' + (S.t - 1), 'het');
    var s = BAI[BAI.indexOf(S.b) - 1];
    if (s) den('#/trinh-chieu/' + s.ma + '/' + s.trang.length, 'het');
  }
  function sangTrang(d) { var n = S.t + d; if (n >= 1 && n <= S.b.trang.length) den('#/trinh-chieu/' + S.b.ma + '/' + n); else sangBai(d); }
  function sangBai(d) { var s = BAI[BAI.indexOf(S.b) + d]; if (s) den('#/trinh-chieu/' + s.ma + '/1'); }
  function tatSan() { if (!S) return; S = null; san.hidden = true; san.innerHTML = ''; document.documentElement.classList.remove('dang-chieu'); if (document.fullscreenElement) document.exitFullscreen(); }
  function toanManHinh() { if (document.fullscreenElement) document.exitFullscreen(); else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(function () { noi('Trình duyệt không cho mở toàn màn hình.'); }); }

  /* ---------- Chép ---------- */
  function chep(chu, ten, nut) {
    function xong() { noi('Đã chép ' + ten); if (nut) { nut.classList.add('da'); var s = $('span', nut); if (s) s.textContent = 'Đã chép'; setTimeout(function () { nut.classList.remove('da'); if (s) s.textContent = 'Chép'; }, 1800); } }
    function cachCu() {
      var o = document.createElement('textarea'), cha = $('dialog[open]') || document.body; o.value = chu; o.style.cssText = 'position:fixed;top:0;left:0;opacity:0'; cha.appendChild(o); o.select();
      var ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; } o.remove();
      if (ok) xong(); else noi('Trình duyệt chặn chép. Bạn bôi đen lời nhắn rồi nhấn Ctrl + C.');
    }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(chu).then(xong, cachCu); else cachCu();
  }
  function chepMa(ma, nut) { chep(LN[ma].t, /^P\d/.test(ma) ? 'lời nhắn ' + ma : 'lời nhắn', nut); }
  function chepSan() { var l = $('.k.co .lenh, .k.co [data-chep-go]', san); if (!l) noi('Trang này không có lời nhắn để chép.'); else if (l.dataset.lenh) chepMa(l.dataset.lenh, $('.chep', l)); else chep(l.dataset.chepGo, l.dataset.chepGo, l); }
  var tB; function noi(t) { bao.textContent = t; bao.classList.add('hien'); clearTimeout(tB); tB = setTimeout(function () { bao.classList.remove('hien'); }, 2400); }

  /* ---------- Hộp mục lục, phím tắt ---------- */
  function moNgan() { ngan.innerHTML = '<div class="ngan-dau"><b>Mục lục</b><button type="button" class="nut-tron" data-lam="dong" aria-label="Đóng mục lục"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>' + mucLuc(dangO); if (!ngan.open) ngan.showModal(); var a = $('[aria-current]', ngan); if (a) a.scrollIntoView({ block: 'center' }); }
  function moPhim() {
    hopPhim.innerHTML = '<div class="ngan-dau"><b>Phím tắt khi trình chiếu</b><button type="button" class="nut-tron" data-lam="dong" aria-label="Đóng"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div><dl>' + lap([['→ hoặc phím cách', 'Bước tiếp'], ['←', 'Lùi một bước'], ['Shift + → / ←', 'Sang trang, về trang'], ['Home / End', 'Trang đầu, trang cuối của bài'], ['N / P', 'Bài sau, bài trước'], ['C', 'Chép lời nhắn trên trang'], ['F', 'Toàn màn hình'], ['B', 'Màn đen, bấm lại để hiện'], ['Esc', 'Mục lục'], ['?', 'Bảng phím này']], function (p) { return '<div><dt><kbd>' + p[0] + '</kbd></dt><dd>' + p[1] + '</dd></div>'; }) + '</dl>';
    if (!hopPhim.open) hopPhim.showModal();
  }
  function dongHop() { if (ngan.open) ngan.close(); if (hopPhim.open) hopPhim.close(); }

  /* ---------- Chuyển trang ---------- */
  var dangO = '', cheTruoc = '', choBuoc = null;
  function den(h, buoc) { choBuoc = buoc || null; if (location.hash === h) tuyen(); else location.hash = h; }
  function thichChieu() { var c = doc('che'); if (window.innerWidth < 900) return false; return c ? c === 'san' : window.innerWidth >= 1600 && window.innerHeight >= 850; }
  function tuyen() {
    var p = (location.hash.replace(/^#\/?/, '') || '').split('/'), ma = p[0], b;
    dongHop();
    if (ma === 'trinh-chieu' && (b = bai(p[1]))) {
      dangO = b.ma; var so = Math.min(b.trang.length, Math.max(1, +p[2] || 1)), bu = choBuoc; choBuoc = null;
      document.title = 'Bài ' + soBai(b) + ' · ' + C.tron(b.trang[so - 1].de) + ' · AI agent và bộ não thứ 2';
      veSan(b, so, bu); return;
    }
    choBuoc = null;
    b = bai(ma);
    if (b && thichChieu()) { location.replace('#/trinh-chieu/' + b.ma + '/' + (p[1] || 1)); return; }
    tatSan();
    var khoa = ma || 'dau', h, ten;
    if (b) { h = trangBai(b); ten = 'Bài ' + soBai(b) + ': ' + b.ten; }
    else if (ma === 'bai-tap') { h = trangBaiTap(); ten = 'Bài tập'; }
    else if (ma === 'bang-lenh') { h = trangLenh(); ten = 'Bảng lệnh'; }
    else { khoa = 'dau'; h = trangDau(); ten = ''; }
    var doi = cheTruoc !== khoa; dangO = khoa;
    if (doi || !chinh.firstElementChild) chinh.innerHTML = h;
    document.body.classList.toggle('la-dau', khoa === 'dau');
    ben.innerHTML = khoa === 'dau' ? '' : mucLuc(khoa);
    document.title = ten ? ten + ' · AI agent và bộ não thứ 2' : 'AI agent và bộ não thứ 2 ứng dụng trong doanh nghiệp';
    if (doi) batSoDo();
    var dich = p[1] && $('#trang-' + p[1], chinh), muc = dich ? $('h2', dich) : $('h1', chinh);
    if (cheTruoc || dich) muc.focus({ preventScroll: true });
    if (dich) dich.scrollIntoView({ behavior: 'instant', block: 'start' }); else window.scrollTo({ top: 0, behavior: 'instant' });
    cheTruoc = khoa;
    var a = $('[aria-current]', ben); if (a) ben.scrollTop = a.offsetTop - ben.clientHeight / 2;
  }

  /* ---------- Nghe bấm và phím ---------- */
  var LAM = {
    mucluc: moNgan, dong: dongHop, phim: moPhim, toi: toi, lui: lui, chep: chepSan, toan: toanManHinh,
    chieu: function () {
      ghi('che', 'san');
      var ds = $$('.trang-bai', chinh), so = 1; ds.forEach(function (s, i) { if (s.getBoundingClientRect().top < window.innerHeight * .4) so = i + 1; });
      den('#/trinh-chieu/' + dangO + '/' + so);
    },
    doc: function () { ghi('che', 'doc'); den('#/' + S.b.ma + (S.t > 1 ? '/' + S.t : '')); },
    dahoc: function () {
      if (daHoc[dangO]) delete daHoc[dangO]; else daHoc[dangO] = 1;
      ghi('da-hoc', JSON.stringify(daHoc)); ben.innerHTML = mucLuc(dangO);
      var n = $('[data-lam=dahoc]', chinh), d = !!daHoc[dangO];
      n.className = 'nut ' + (d ? 'nut-phu' : 'nut-chinh'); n.setAttribute('aria-pressed', d); n.textContent = d ? 'Đã học, bỏ đánh dấu' : 'Đánh dấu đã học';
    }
  };
  document.addEventListener('click', function (e) {
    var t = e.target, n;
    if (t === ngan || t === hopPhim) return dongHop();
    if (!t.closest) return;
    if ((n = t.closest('[data-nhay]'))) { e.preventDefault(); var m = $('h1', chinh); if (m) { m.focus(); m.scrollIntoView(); } return; }
    if ((n = t.closest('[data-chep]'))) return chepMa(n.dataset.chep, n);
    if ((n = t.closest('[data-chep-go]'))) return chep(n.dataset.chepGo, n.dataset.chepGo, n);
    if ((n = t.closest('[data-lam]'))) return LAM[n.dataset.lam]();
    if ((n = t.closest('[data-lai]'))) return chay(n.closest('.k-sodo'));
    if ((n = t.closest('[data-toi]'))) { var g = n.closest('.k-sodo'); dung(g); return dat(g, +n.dataset.toi); }
    if ((n = t.closest('.ngan a')) && n.getAttribute('href') === location.hash) return dongHop();
    if (S && t.closest('.san') && !t.closest('a, button') && !String(window.getSelection())) { if (e.clientX < window.innerWidth * .25) lui(); else toi(); }
  });
  document.addEventListener('input', function (e) { if (e.target.id === 'tim') locLenh(e.target.value); });
  document.addEventListener('keydown', function (e) {
    if (!S || ngan.open || hopPhim.open || e.ctrlKey || e.metaKey || e.altKey) return;
    var k = e.key, nut = e.target.closest && e.target.closest('button, a');
    if (nut && (k === ' ' || k === 'Enter')) return;
    var den_ = $('.san-den', san), v = {
      ArrowRight: e.shiftKey ? function () { sangTrang(1); } : toi, PageDown: toi, ' ': toi, Enter: toi,
      ArrowLeft: e.shiftKey ? function () { sangTrang(-1); } : lui, PageUp: lui,
      Home: function () { den('#/trinh-chieu/' + S.b.ma + '/1'); }, End: function () { den('#/trinh-chieu/' + S.b.ma + '/' + S.b.trang.length); },
      n: function () { sangBai(1); }, p: function () { sangBai(-1); }, c: chepSan, f: toanManHinh, b: function () { den_.hidden = !den_.hidden; }, Escape: moNgan, '?': moPhim
    }[k.length === 1 ? k.toLowerCase() : k];
    if (!v) return;
    e.preventDefault();
    if (k.toLowerCase() !== 'b' && !den_.hidden) { den_.hidden = true; return; }
    v();
  });
  var tN; ['mousemove', 'touchstart', 'focusin'].forEach(function (s) { document.addEventListener(s, function () { if (!S) return; san.classList.add('thay-nut'); clearTimeout(tN); tN = setTimeout(function () { san.classList.remove('thay-nut'); }, 2600); }, { passive: true }); });
  window.addEventListener('resize', function () { if (S) coGian(); });
  window.addEventListener('hashchange', tuyen);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (S) vua(); });
  if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', function () { if (S) vua(); });
  tuyen();
})();
