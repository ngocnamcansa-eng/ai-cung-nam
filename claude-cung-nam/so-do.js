/* Sơ đồ có hiệu ứng cho khóa Claude cùng Nam.
   Mỗi hàm nhận một khối nội dung, trả về mã HTML và số bước.
   Phần tử có data-b="3" thì hiện ra từ bước 3. Gốc sơ đồ có lớp b1, b2... theo bước đã tới. */
(function () {
  'use strict';
  var C = window.CAU; // hàm đổi chữ trong nội dung sang HTML
  function lap(ds, f) { return ds.map(f).join(''); }
  function b(n) { return ' data-b="' + n + '"'; }
  var MUI = '<i class="mui" aria-hidden="true"></i>';
  var NGUOI = '<svg viewBox="0 0 40 58" aria-hidden="true"><circle cx="20" cy="12" r="10"/><path d="M2 58c0-21 7-31 18-31s18 10 18 31z"/></svg>';
  var TICK = '<svg class="tick" viewBox="0 0 16 16" aria-hidden="true"><path d="m3 8.5 3.3 3.2L13 4.8"/></svg>';
  function giay(n, chu) { return '<span class="giay-sd"' + (n ? b(n) : '') + '>' + (chu || '') + '</span>'; }
  function so(ten, phu, n) { return '<span class="quyen-so"' + (n ? b(n) : '') + '><b>' + C(ten) + '</b><i></i><i></i><i></i>' + (phu ? '<em>' + C(phu) + '</em>' : '') + '</span>'; }

  var VE = {
    honbac: function () {
      return '<div class="hb"><div class="hb-xa"' + b(2) + '>' + NGUOI + '<span>Giỏi AI nhất thế giới</span></div><div class="hb-hang">' +
        lap(['', '', '', 'Bạn', '', '', ''], function (t, i) {
          return '<div class="hb-ng' + (t ? ' ban' : '') + '" style="--i:' + i + '">' + (t ? '<strong' + b(4) + '>3 tiếng <u>20 phút</u></strong>' : '') +
            '<span class="hb-ng2">' + NGUOI + '</span><i class="bac"></i><i class="bac hai"></i>' + (t ? '<span class="hb-ten">Bạn</span>' : '') + '</div>';
        }) + '</div></div>';
    },
    vong: function (p) {
      var n = p.nut.length;
      return '<div class="vg n' + n + '" style="--n:' + n + '"><svg class="vg-vong" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><ellipse cx="50" cy="50" rx="37" ry="38" pathLength="100"/><ellipse class="chay" cx="50" cy="50" rx="37" ry="38" pathLength="100"/></svg>' +
        lap(p.nut, function (t, i) {
          var g = (i / n) * 2 * Math.PI - Math.PI / 2;
          return '<span class="vg-nut" data-b="' + (i + 1) + '" style="left:' + (50 + 37 * Math.cos(g)).toFixed(2) + '%;top:' + (50 + 38 * Math.sin(g)).toFixed(2) + '%"><small>' + (i + 1) + '</small>' + C(t) + '</span>';
        }) + '<span class="vg-giua">' + C(p.giua) + '</span></div>';
    },
    baocao: function () {
      return { n: 6, html: '<div class="bc"><div class="to-giay"' + b(1) + '><small>Bản đầu</small><b>Báo cáo quý 3</b><p>Nhìn chung doanh thu quý này tăng tốt.</p><p>Một số sản phẩm bán chạy, vài sản phẩm bán chậm hơn.</p><p>Cần tiếp tục cố gắng ở quý sau.</p></div>' +
        '<div class="bc-gop"' + b(2) + '><span>Bao nhiêu?</span><span>Vì sao?</span><span>Nên làm gì?</span></div>' +
        '<div class="to-giay moi"' + b(3) + '><small>Sau khi góp ý</small><b>Quý 3 đạt 1.240 triệu</b><p' + b(4) + '>Tháng 9 tăng <mark>42%</mark>, nhờ khách đặt sớm cho mùa Tết.</p><p' + b(5) + '>Tinh dầu vỏ bưởi dẫn đầu: <mark>310 triệu</mark>.</p><p' + b(6) + '>Tinh dầu hương nhu giảm ba tháng liền. <mark>Đề xuất:</mark> bán kèm theo bộ.</p></div></div>' };
    },
    chang: function (p) {
      var n = p.ds.length;
      return { n: n + (p.vongLai ? 1 : 0), html: '<div class="cg' + (n > 4 ? ' dai' : '') + '" style="--n:' + n + '"><ol>' + lap(p.ds, function (d, i) {
        return '<li' + b(i + 1) + '><small>' + (i + 1) + '</small><b>' + C(d.ten) + '</b><span>' + C(d.t) + '</span></li>';
      }) + '</ol>' + (p.vongLai ? '<p class="cg-lai"' + b(n + 1) + '>Quay lại bước 1, mỗi vòng bộ não hiểu mình hơn một chút</p>' : '') + '</div>' };
    },
    tuyen: function (p) {
      return { n: p.hang.length, html: '<div class="ty">' + (p.dauCot ? '<div class="ty-dau"><span>' + p.dauCot[0] + '</span><span>' + p.dauCot[1] + '</span></div>' : '') + lap(p.hang, function (h, i) {
        var lop = (h.dung ? ' dung' : '') + (h.chan ? ' chan' : '') + (h.ve ? ' ve' : '') + (h.o ? ' o' : '') + (h.sang ? ' sang' : '');
        return '<div class="ty-hang' + lop + ' n' + h.nut.length + '"' + b(i + 1) + '>' + (h.nhan ? '<strong>' + C(h.nhan) + '</strong>' : '') + '<div class="ty-duong">' +
          lap(h.nut, function (t, j) { return (j ? MUI : '') + (t ? '<span class="nut-sd">' + C(t) + '</span>' : '<span class="nut-sd trong">Không gửi</span>'); }) +
          '</div><p>' + C(h.ghi) + '</p></div>';
      }) + '</div>' };
    },
    quyen: function () {
      var T = ['tu', 'Tự làm'], H = ['hoi', 'Hỏi trước'], K = ['ko', 'Không làm'], A = ['tu', 'Tự làm, có kiểm tra'];
      var ds = [['Manual', 'Duyệt từng thay đổi', T, H, H], ['Accept edits', 'Khỏi hỏi khi sửa file', T, T, H], ['Plan', 'Chỉ đọc và lập kế hoạch', T, K, K], ['Auto', 'Nhật Anh khuyên dùng cho hầu hết việc', T, A, A]];
      return { n: 4, html: '<div class="qy"><div class="qy-dau"><span></span><span>Đọc file</span><span>Sửa file</span><span>Chạy lệnh</span></div>' + lap(ds, function (d, i) {
        return '<div class="qy-hang"' + b(i + 1) + '><span class="qy-ten"><b>' + d[0] + '</b><small>' + d[1] + '</small></span>' + lap(d.slice(2), function (o, j) { return '<span class="qy-o ' + o[0] + '" data-cot="' + ['Đọc file', 'Sửa file', 'Chạy lệnh'][j] + '">' + o[1] + '</span>'; }) + '</div>';
      }) + '</div>' };
    },
    andanh: function () {
      return { n: 2, html: '<div class="ad"' + b(1) + '><span>Tên thật, số điện thoại, email</span>' + MUI + '<span class="ma"' + b(2) + '>KH001</span><span class="ma"' + b(2) + '>KH002</span></div>' };
    },
    nguoimoi: function () {
      return '<div class="nm"><div class="nm-ng">' + NGUOI + '<b><span>Người mới</span><span>Claude</span></b></div><div class="nm-hoi">' + lap(['Báo cáo dài hay ngắn?', 'Khách hay hỏi gì?', 'File nào mới nhất?'], function (t, i) {
        return '<span' + b(i + 1) + '><i class="hoi">?</i><i class="biet">' + TICK + '</i>' + t + '</span>'; }) + '<em' + b(4) + '>Bạn kể thì nó biết</em></div></div>';
    },
    phieu: function (p) {
      return { n: p.ds.length, html: '<ol class="ph">' + lap(p.ds, function (d, i) {
        return '<li' + b(i + 1) + '><small>' + (i + 1) + '</small><b>' + C(d.ten) + '<span>' + C(d.hoi) + '</span></b><p>' + C(d.vd) + '</p></li>'; }) + '</ol>' };
    },
    hopthe: function (p) {
      return '<div class="ht"><div class="ht-viec"' + b(3) + '>File quy trình này, làm thành bài thuyết trình.</div><div class="ht-hop">' + lap(p.the, function (t, i) {
        return '<span class="ht-the' + (i === p.chon ? ' chon' : '') + '" style="--i:' + i + '">' + t + '</span>'; }) + '</div>' +
        '<div class="ht-ra"><div class="ht-mo"' + b(4) + '><b>Thuyết trình quy trình</b><i>1. Đọc file gốc</i><i>2. Dàn slide theo mẫu</i><i>3. Tự kiểm từng slide</i></div><span class="tep-sd"' + b(5) + '>quy-trinh-1.pptx</span><span class="tep-sd"' + b(6) + '>quy-trinh-2.pptx</span></div></div>';
    },
    nghiemthu: function () {
      return '<div class="nt"><div class="nt-xap"' + b(1) + '><i></i><i></i><i><b>27</b> slide</i></div><ul>' + lap(['Hai con số không khớp nhau', 'Số mục bị nhảy, bị trùng', 'Chú thích ảnh tự đặt'], function (t, i) {
        return '<li' + b(i + 2) + '><span>' + (i < 2 ? 'Trong file gốc' : 'Claude tự làm') + '</span><b>' + t + '</b><em>Người làm quyết</em></li>'; }) + '</ul></div>';
    },
    tepskill: function () {
      var ds = ['Bố cục: mở đầu, từng bước, cảnh báo, tóm lại', 'Kiểu trình bày giống các bài mẫu', 'Hình đặt đúng bước đang nói', 'Mỗi slide một lời giảng riêng, không chép lặp', 'Tự xem lại từng slide: tràn chữ, đè hình', 'Báo lại chỗ file gốc chưa khớp'];
      return { n: 6, html: '<div class="cua"><div class="cua-dau"><i></i><i></i><i></i><span>SKILL.md</span></div><p class="cua-ten"><b>thuyet-trinh-quy-trinh</b> Dùng khi có file quy trình cần làm thành bài thuyết trình.</p><ol>' + lap(ds, function (t, i) { return '<li' + b(i + 1) + '>' + t + '</li>'; }) + '</ol></div>' };
    },
    so: function (p) {
      if (p.kieu === 'mot') return '<div class="bn mot"><span class="bn-luc"><u>Hôm qua</u><u>Sáng nay</u></span><div class="bn-mat">' + giay(0, 'Dặn dò') + giay(0, 'File') + giay(0, 'Trả lời') + giay(0, 'Góp ý') + '<em>Bàn trống</em></div>' + so('CLAUDE.md', 'Claude đọc đầu tiên') + '</div>';
      return '<div class="hs">' + so('Sổ của bạn', 'Dùng cho mọi thư mục', 1) + '<div class="hs-tm"' + b(2) + '><small>Thư mục dự án A</small>' + so('CLAUDE.md', 'Chỉ dùng ở đây') + '</div><span class="hs-nho"' + b(3) + '>Nhớ: câu đầu là kết luận</span><span class="hs-noi"' + b(4) + '>“Lần này viết dài hơn nhé.”</span></div>';
    },
    ban: function () {
      return '<div class="bn day"><span class="bn-muc"><i></i></span><div class="bn-mat">' + lap(['Tin nhắn', 'File 1', 'Trả lời', 'File 2', 'Tin nhắn', 'File 3', 'Trả lời', 'Góp ý'], function (t) { return giay(0, t); }) + '<span class="bn-gom">Tóm tắt</span><em>Bàn trống</em></div>' + so('CLAUDE.md', 'Vẫn còn') + '</div>';
    },
    token: function () {
      function hang(n, k) { var s = ''; for (var i = 1; i <= n; i++) s += '<i class="' + (i === n ? 'moi' : '') + '">' + i + '</i>'; return '<div class="tk-hang"' + b(k) + '><span>Tin ' + n + '</span><div>' + s + '</div></div>'; }
      return '<div class="tk"><p class="tk-cat"' + b(1) + '>' + lap(['Tóm', ' tắt', ' giúp', ' mình', ' ba', ' biên', ' bản', ' họp'], function (t) { return '<i>' + t.trim() + '</i>'; }) + '</p>' + hang(1, 2) + hang(2, 3) + hang(3, 4) + hang(4, 4) + '<p class="tk-ghi"' + b(2) + '><i class="moi"></i> tin mới <i></i> đọc lại</p></div>';
    },
    dem: function () {
      function h(k, ten, lop, ghi) { return '<div class="dm-hang ' + lop + '"' + b(k) + '><b>' + ten + '</b><div><i></i><i></i><i></i><i></i><i class="moi"></i></div><span>' + ghi + '</span></div>'; }
      return '<div class="dm">' + h(1, 'Làm liền mạch', '', 'Lấy phần cất sẵn, chỉ đọc tin mới') + h(2, 'Đổi model', 'lai', 'Đọc lại hết') + h(3, 'Nghỉ khoảng một giờ', 'lai', 'Đọc lại hết') + '</div>';
    },
    hanmuc: function () {
      return '<div class="hm">' + lap([['Opus', 5], ['Sonnet', 10], ['Haiku', 20]], function (d, i) {
        var s = ''; for (var j = 0; j < d[1]; j++) s += '<i style="--j:' + j + '"></i>';
        return '<div' + b(i + 1) + '><b>' + d[0] + '</b><span>' + s + '</span><em>' + d[1] + ' việc</em></div>'; }) + '</div>';
    },
    nghi: function () {
      return '<div class="ng">' + lap(['low', 'medium', 'high', 'xhigh', 'max'], function (t, i) { return '<div' + b(i + 1) + ' style="--c:' + (i + 1) + '"><i></i><b>' + t + '</b>' + (i === 1 ? '<small>mặc định</small>' : '') + '</div>'; }) + '</div>';
    },
    ghep: function (p) {
      var n = p.manh.length;
      return { n: p.chu ? p.chu.length : n + 1, html: '<div class="gh n' + n + '"><div class="gh-manh">' + lap(p.manh, function (m, i) {
        return '<div' + b(i + 1) + '><b>' + C(m.ten) + '</b><span>' + C(m.t) + '</span>' + (m.bai ? '<small>' + m.bai + '</small>' : '') + '</div>'; }) + '</div><i class="gh-noi" aria-hidden="true"></i><strong' + b(n + 1) + '>' + C(p.ra) + '</strong></div>' };
    },
    bantin: function () {
      return '<div class="bt2"><div class="bt2-chat"><span class="ai"' + b(1) + '>Mỗi sáng bạn cần biết gì trước?</span><span' + b(1) + '>Lịch hôm nay, rồi thư cần trả lời.</span><span' + b(3) + '>Đưa tin AI lên đầu, viết kỹ hơn, sát việc của mình hơn.</span></div>' +
        '<div class="cua bt2-to"' + b(2) + '><div class="cua-dau"><i></i><i></i><i></i><span>Bản tin sáng</span></div><div class="muc lich"><b>Lịch hôm nay</b><i></i><i></i></div><div class="muc thu"><b>Thư cần trả lời</b><i></i><i></i></div><div class="muc tin"><b>Tin AI</b><i></i><i></i><u>Vì sao liên quan tới bạn</u></div></div></div>';
    },
    tuan: function () {
      return '<div class="tn">' + lap(['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6'], function (t, i) {
        return '<div class="' + (i === 2 ? 'lo' : '') + '" style="--i:' + i + '"><b>' + t + '</b><span>8:00</span><i class="tn-o">' + TICK + '</i>' + (i === 2 ? '<em class="ngu">Máy ngủ</em><em class="bu">Chạy bù</em>' : '') + '</div>'; }) + '</div>';
    },
    hoso: function () {
      var ds = [['Chị đang làm gì?', 'Trưởng nhóm marketing ở Đồi Mây'], ['Kết quả nào chị tự hào?', 'Trăng Vàng bán được 169 triệu, tháng 9 tăng 42%'], ['Trang này cho ai xem?', 'Nhà tuyển dụng, đối tác'], ['Xem xong họ nên làm gì?', 'Gửi email cho Vy']];
      return '<div class="hx"><div class="hx-hoi">' + lap(ds, function (d, i) { return '<span' + b(i + 1) + '>' + d[0] + '</span>'; }) + '</div><div class="cua"><div class="cua-dau"><i></i><i></i><i></i><span>ho-so.md</span></div><ul>' + lap(ds, function (d, i) { return '<li' + b(i + 1) + '><small>' + ['Công việc', 'Kết quả', 'Người xem', 'Lời mời'][i] + '</small>' + d[1] + '</li>'; }) + '</ul></div></div>';
    },
    suatrang: function () {
      return '<div class="st"><div class="st-mau"' + b(2) + '><small>Ảnh mẫu mình thích</small><i></i><i></i><i></i></div><div class="cua st-trang"><div class="cua-dau"><i></i><i></i><i></i><span>Trang của Khánh Vy</span></div><div class="st-than"><svg class="trang-ram" viewBox="0 0 120 90" aria-hidden="true"><circle cx="78" cy="34" r="26"/><g><path d="M14 66c0-9 7-15 18-15s18 6 18 15v8H14z"/><path d="M20 62c4 3 8 3 12 0s8-3 12 0"/></g></svg><b>Khánh Vy</b><p>Trưởng nhóm marketing</p><span class="st-nut">Gửi email</span><div class="st-o"><i></i><i></i><i></i></div></div></div></div>';
    },
    moc: function () {
      return '<div class="mc"><div class="mc-tep"' + b(1) + '><i>trang-final</i><i>trang-final-2</i><i>trang-final-cuoi</i></div><div class="mc-git"' + b(2) + '><small>Git, trên máy bạn</small><ol><li>Bản đầu</li><li>Đổi màu</li><li>Thêm ảnh</li></ol></div><div class="mc-hub"' + b(3) + '><small>GitHub, trên mạng</small><b>Cả dự án và lịch sử</b></div><div class="mc-link"' + b(4) + '><small>Ai có link cũng mở được</small><b>ten-ban.github.io</b></div></div>';
    },
    banao: function () {
      return { n: 3, html: '<div class="bo">' + lap([['Bộ não 1', 'Đầu mình', 'Lúc nhớ, lúc quên'], ['Bộ não 2', 'Thư mục trên máy mình', 'Ghi lại điều mình biết, nối mình với AI'], ['Bộ não 3', 'AI', 'Biết rất rộng, nhưng không biết mình là ai']], function (d, i) {
        return '<div class="o' + i + '"' + b(i + 1) + '><small>' + d[0] + '</small><b>' + d[1] + '</b><span>' + d[2] + '</span></div>'; }) + '</div>' };
    }
  };

  window.SODO = {
    ve: function (p) {
      var r = VE[p.ten](p);
      if (typeof r === 'string') r = { html: r, n: p.chu.length };
      return r;
    },
    toi: function (goc, buoc) { // đưa một khối về đúng bước
      goc.dataset.buoc = buoc;
      var n = +goc.dataset.n || 0;
      for (var i = 1; i <= n; i++) goc.classList.toggle('b' + i, i <= buoc);
      goc.querySelectorAll('[data-b]').forEach(function (e) {
        e.classList.toggle('hien', +e.dataset.b <= buoc);
        e.classList.toggle('dang', +e.dataset.b === buoc);
      });
    }
  };
})();
