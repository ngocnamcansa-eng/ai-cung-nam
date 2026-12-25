/* ====================================================================
   NỘI DUNG KHÓA CLAUDE CÙNG NAM
   Muốn sửa chữ trên trang thì sửa ở file này, không cần đụng file khác.

   Cách viết trong câu:
     **chữ đậm**     [[chữ có vệt bút]]     `lệnh hoặc tên file`
     [chữ hiện ra](đường link)

   Mỗi bài có nhiều trang (trang), mỗi trang gồm nhiều khối (khoi):
     doc    đoạn văn, chỉ hiện khi đọc, không hiện khi trình chiếu
     y      danh sách từng ý
     the    các thẻ đặt cạnh nhau
     bang   bảng
     doi    hai cột so sánh
     sodo   sơ đồ, "chu" là lời chú thích từng bước
     lenh   lời nhắn để chép, lấy theo mã ở phần LOI_NHAN
     go     lệnh gõ, lấy theo phần LENH
     bt     bài tập, lấy theo mã ở phần BAI_TAP
     chot   câu chốt        luu   lưu ý
   Khối nào có  san: false  thì cũng chỉ hiện khi đọc.
   ==================================================================== */

window.KHOA = {
  ten: "AI agent và bộ não thứ 2 ứng dụng trong doanh nghiệp",
  gioiThieu: "Khóa học cho người đi làm, không cần biết lập trình. Bạn học cách giao việc cho Claude ngay trên máy mình, kiểm lại kết quả, rồi giữ cách làm tốt để lần sau dùng tiếp.",
  lamDuoc: [
    { nhan: "Việc 1", ten: "File quy trình thành bài thuyết trình", t: "Claude làm bản đầu, bạn góp ý. Ưng rồi thì lưu thành skill cho những file sau.", bai: "L08" },
    { nhan: "Việc 2", ten: "Bản tin buổi sáng", t: "Claude hỏi bạn muốn đọc gì, rồi tự soạn sẵn mỗi sáng ngày làm việc.", bai: "L15" },
    { nhan: "Việc 3", ten: "Trang web của chính bạn", t: "Claude phỏng vấn, dựng trang, rồi đưa lên mạng thành một đường link thật.", bai: "L16" }
  ],
  phan: [
    { so: 1, ten: "Làm quen với Claude Code", t: "Ba kỹ năng cần có, Claude Code là gì, và cách để Claude dạy lại mình." },
    { so: 2, ten: "Làm việc an toàn", t: "Claude vào được đâu, khi nào phải hỏi, file nào rời khỏi máy." },
    { so: 3, ten: "Giao việc và skill", t: "Cách giao để có kết quả dùng được, và cách giữ lại một lần làm tốt." },
    { so: 4, ten: "Bộ nhớ và chi phí", t: "Cuốn sổ bàn giao, mặt bàn có giới hạn, và cách dùng đỡ tốn hạn mức." },
    { so: 5, ten: "Kết nối công cụ", t: "Nối Claude với lịch, email, rồi hẹn giờ cho nó tự chạy." },
    { so: 6, ten: "Xây và go live", t: "Mỗi người tự làm một trang web và đưa lên mạng." },
    { so: 7, ten: "Hệ điều hành AI và bộ não thứ hai", t: "Ghép các mảnh lại thành một hệ thống của riêng mình." }
  ],
  chuanBi: [
    { ten: "Gói Pro trở lên", t: "Gói miễn phí chỉ có Chat, chưa có Code. Pro giá 20 USD một tháng, đủ để bắt đầu." },
    { ten: "Cài ứng dụng Claude", t: "Tải ở [claude.com/download](https://claude.com/download), đăng nhập, rồi mở thử thẻ **Code**." },
    { ten: "Thư mục thực hành", t: "Tải [3 biên bản họp giả sử](../tai-ve/thuc-hanh-bien-ban.zip) (file zip, công ty và số liệu đều là giả), giải nén ra một chỗ dễ tìm. Bài 3, 6, 9 dùng bộ này." },
    { ten: "Một file của bạn cho bài 8", t: "Chọn sẵn một file Word hay PDF muốn làm thành bài thuyết trình. Không chọn file mật." },
    { ten: "Nói thay vì gõ", t: "Windows nhấn `Win + H`, máy Mac nhấn `Fn` hai lần. Nhớ thêm tiếng Việt vào phần đọc chính tả. Máy không tự thêm dấu câu cũng không sao, Claude vẫn hiểu. Các bước chi tiết có ở [trang hướng dẫn của Nhật Anh](https://nhatanh.ai/claude-zero/#/K3)." }
  ]
};

window.BAI = [];

/* ===================== PHẦN 1. LÀM QUEN ===================== */
BAI.push({
  ma: "L01", phan: 1, ten: "Ba kỹ năng của người “giỏi AI”", ngan: "Ba kỹ năng", nhan: "Tư duy", phut: 7, video: "8:27",
  mota: "Biết AI làm được gì, có gu trong nghề mình, sửa nhanh qua từng vòng. Ba thứ này bền hơn việc nhớ từng nút bấm.",
  trang: [
    { slide: "S03", de: "AI làm càng rẻ, [[người biết chọn]] càng hiếm", khoi: [
      { k: "doc", t: "Bây giờ một email nháp, một bảng tính hay một trang web, AI làm trong vài phút. Ai cũng làm ra được, nên phần đáng giá nằm ở chỗ khác: biết nên làm gì, giữ bản nào, sửa chỗ nào." },
      { k: "the", cot: 3, ds: [
        { nhan: "Kỹ năng 1", ten: "Hiểu về AI", t: "Biết nó làm tốt gì, chưa tốt gì. Hơn người xung quanh một bậc là đủ." },
        { nhan: "Kỹ năng 2", ten: "Có gu và chuyên môn sâu", t: "AI làm ra nhiều bản. Bạn là người biết bản nào nộp được." },
        { nhan: "Kỹ năng 3", ten: "Thử và cải thiện nhanh", t: "Có bản nháp sớm, nhìn ra chỗ hỏng sớm, sửa sớm." } ] },
      { k: "doc", t: "Công cụ AI đổi từng tháng, thuộc nút bấm hôm nay thì vài tháng nữa lại phải học lại. Ba kỹ năng trên thì dùng được với công cụ nào cũng vậy." },
      { k: "luu", nhan: "Nhớ hồi mới có Excel", t: "Kế toán từng cộng sổ bằng tay. Ai chịu học Excel sớm thì nhanh hơn hẳn, sau đó tốc độ ấy thành mức bình thường của cả nghề." } ] },

    { slide: "S04", de: "Kỹ năng 1: [[hiểu về AI]]", khoi: [
      { k: "sodo", ten: "honbac", chu: [
        "Quanh bạn có đồng nghiệp, sếp, khách hàng.",
        "Bạn không cần đuổi theo người giỏi AI nhất thế giới.",
        "Hiểu hơn những người quanh mình **một bậc** là đủ.",
        "Cho họ thấy con số: việc từng mất 3 tiếng, giờ còn 20 phút. Cần người lo chuyện AI, họ sẽ tìm bạn.",
        "Rồi cả nghề lên mức mới, giống chuyện Excel. Người đi trước đã quen từ lâu." ] },
      { k: "doc", t: "Bắt đầu nhỏ thôi: **một công cụ** và **một việc bạn làm mỗi tuần**. Ghi lại trước khi dùng Claude mất bao lâu, sau khi dùng mất bao lâu, chỗ nào vẫn phải là bạn làm. Có con số trước và sau thì bạn có chuyện cụ thể để kể với sếp và đồng nghiệp." } ] },

    { slide: "S05", de: "Kỹ năng 2: [[có gu]] và chuyên môn sâu", khoi: [
      { k: "doi",
        trai: { nhan: "AI lo", ten: "Làm ra bản nháp", ds: ["Như trang giấy trắng, viết gì cũng được", "Nhanh, nhiều bản, không ngại sửa", "Không tự biết chuyện riêng trong nghề của bạn"] },
        phai: { nhan: "Bạn lo", ten: "Dẫn dắt và chịu trách nhiệm", ds: ["Chọn bản nào đủ tốt để nộp", "Chỉ ra chỗ sai, chỗ còn chung chung", "Đứng tên trên kết quả, hay dở đều là mình"], nhanManh: true } },
      { k: "doc", t: "Gu không phải trời cho. Xem nhiều thứ tốt, tự hỏi vì sao nó tốt, rồi đòi hỏi kết quả của mình cũng phải như vậy. Chuyên môn cũng thế: càng hiểu sâu việc mình làm, bạn càng nhanh thấy chỗ AI nói sai hoặc nói cho có." },
      { k: "chot", t: "AI viết, nhưng **người nộp vẫn là bạn**." } ] },

    { slide: "S06", de: "Cùng một báo cáo, [[trước và sau]] khi góp ý", khoi: [
      { k: "sodo", ten: "baocao" },
      { k: "luu", nhan: "Số liệu minh họa", t: "Đây là ví dụ giả định để thấy sự khác nhau, không phải số liệu của công ty nào." },
      { k: "doc", t: "Bản đầu không có câu nào sai, nhưng đọc xong không ai biết phải làm gì, vì chẳng có con số nào. Bản sau có số, có kết luận, có việc đề xuất. Nó tốt lên nhờ người góp ý hiểu nghề: biết mùa Tết khách đặt sớm, biết món nào giảm ba tháng liền thì nên bán kèm theo bộ. Những chuyện đó AI không tự biết." } ] },

    { slide: "S07", de: "Cùng một trang web, [[chưa đẹp và đẹp]]", khoi: [
      { k: "anhdoi",
        trai: { src: "../anh-truoc-sau/landing-truoc.png", nhan: "Chưa đẹp", alt: "Trang giới thiệu nền tím hồng, chữ đổi màu, ba nút ba màu, nhiều biểu tượng cảm xúc", t: "Nền tím, ba nút ba màu, chỗ nào cũng có biểu tượng. Đặt tên ai vào cũng được." },
        phai: { src: "../anh-truoc-sau/landing-sau.png", nhan: "Đẹp", alt: "Trang giới thiệu của Nguyễn Ngọc Nam: nền xanh lá đậm, ảnh chân dung trong giọt tinh dầu màu vàng, một nút chính", t: "Cùng nội dung. Hai màu xuyên suốt, một nút chính, ảnh nằm trong giọt tinh dầu nên biết ngay làm nghề gì." } },
      { k: "doc", t: "Bản đẹp là trang giới thiệu của Nam. Bản chưa đẹp được dựng lại từ cùng nội dung để so sánh. Claude làm được cả hai, khác nhau ở chỗ người giao việc biết thế nào là đẹp và nói rõ mình muốn gì." } ] },

    { slide: "S08", de: "Kỹ năng 3: [[thử và cải thiện nhanh]]", khoi: [
      { k: "sodo", ten: "vong", nut: ["Làm nháp", "Xem", "Sửa"], giua: "Vòng càng nhanh, kết quả tốt đến càng sớm", chu: [
        "Làm nhanh một bản nháp. Lần đầu hiếm khi đúng ý, chuyện đó bình thường.",
        "Xem chỗ nào chưa ổn.",
        "Sửa đúng chỗ đó, rồi quay lại vòng mới.",
        "Biết lúc dừng: nói trước thế nào là xong, tốt nhất là bằng **một con số**.",
        "Nói thay vì gõ để mỗi vòng nhanh hơn." ] },
      { k: "doc", t: "Giống lúc dạy trẻ đi xe đạp. Không ai đặt đứa bé lên yên rồi bỏ đi. Mình giữ xe, chỉnh từng chút, thấy vững thì buông dần. Người dùng AI giỏi cũng đi qua nhiều vòng nhỏ như thế, thay vì ngồi nghĩ một lời nhắn hoàn hảo ngay lần đầu." } ] },

    { slide: "S09", de: "Làm thử: [[bài 1]]", khoi: [ { k: "bt", ds: ["BT1.1", "BT1.2"] } ] }
  ]
});

BAI.push({
  ma: "L02", phan: 1, ten: "Claude Chat, Claude Code và Claude in Chrome", ngan: "Chat, Code, Chrome", nhan: "Phần mềm Claude", phut: 8, video: "14:37",
  mota: "Ba cách dùng Claude, khác nhau ở chỗ nó làm việc ở đâu. Khóa này dùng Code.",
  trang: [
    { slide: "S10", de: "Claude Code là [[một AI agent]] làm việc trên máy bạn", khoi: [
      { k: "sodo", ten: "chang", ds: [
        { ten: "Bạn giao mục tiêu", t: "Nói cần kết quả gì" },
        { ten: "Claude tự đọc file", t: "Trong thư mục bạn chọn" },
        { ten: "Làm và kiểm tra", t: "Viết, sửa, chạy lệnh" },
        { ten: "Báo lại", t: "File nằm sẵn trên máy" } ] },
      { k: "doc", t: "Claude Code làm thẳng trên file trong thư mục bạn chọn: mở ra đọc, tạo file mới, sửa file, chạy lệnh. Vì vậy bạn không phải tải file lên, cũng không phải chép kết quả về." },
      { k: "chot", t: "Bạn giao **mục tiêu**, không cần chỉ từng bước." } ] },

    { slide: "S11", de: "[[Vòng làm việc]] của agent", khoi: [
      { k: "sodo", ten: "vong", nut: ["Nhận việc", "Đọc", "Làm", "Kiểm tra", "Báo cáo, hỏi lại"], giua: "Chưa đạt thì lặp tiếp", chu: [
        "Nhận việc: hiểu bạn muốn gì.",
        "Đọc: mở những file cần trong thư mục.",
        "Làm: viết, sửa, tạo file, chạy lệnh.",
        "Kiểm tra: tự xem lại kết quả của mình.",
        "Báo cáo khi xong, hoặc hỏi lại chỗ chưa rõ.",
        "Chưa đạt thì đi thêm một vòng, cho tới khi xong." ] },
      { k: "doc", t: "Chatbot trả lời xong một câu là dừng. Agent thì làm rồi tự soát bài của mình, chỗ nào hỏng nó sửa tiếp, tới lúc bí thật mới quay sang hỏi bạn." } ] },

    { slide: "S12", de: "Chat và Code [[khác nhau chỗ nào]]", khoi: [
      { k: "doi",
        trai: { nhan: "Chat", ten: "Như người làm từ xa", ds: ["Chạy trên máy chủ của Anthropic", "Phiên và kết quả lưu trong tài khoản Claude", "Trả lời, viết nháp, cùng nghĩ, làm tài liệu, slide, bảng tính"] },
        phai: { nhan: "Code", ten: "Như nhân viên ngồi trong văn phòng bạn", ds: ["Làm trong thư mục bạn chọn, trên máy bạn", "Dùng được phần mềm đã cài, ví dụ Python, Git", "Để lại file của bạn: skill, script, trang web"], nhanManh: true } },
      { k: "doc", t: "Người làm từ xa nhận file bạn đưa, làm ở chỗ của họ rồi gửi lại. Nhân viên ngồi trong văn phòng thì mở thẳng tủ hồ sơ, dùng máy móc có sẵn trong phòng, và để lại sổ tay tại chỗ. Lần sau họ làm tiếp luôn từ cuốn sổ đó." },
      { k: "doc", t: "Ứng dụng Claude trên máy tính giờ có hai thẻ là Chat và Code. Trước đây còn thẻ Cowork, nay đã gộp vào Chat. Chat bây giờ cũng đọc, sửa được file trên máy và chạy việc theo lịch. Khác nhau chính là **làm ở đâu** và **kết quả nằm ở đâu**." } ] },

    { slide: "S13", de: "Chọn cái nào, vì sao khóa này [[dùng Code]]", khoi: [
      { k: "bang", dau: ["Việc của bạn", "Nên dùng"], hang: [
        ["Làm xong là thôi: hỏi một câu, viết một email", "**Chat**"],
        ["Xây thứ dùng lâu dài, của riêng mình", "**Code**"] ] },
      { k: "the", cot: 3, ds: [
        { nhan: "Lý do 1", ten: "Máy thật", t: "Dùng được mọi phần mềm trên máy. Dựng trang web, chạy thử, đưa lên mạng ngay tại chỗ." },
        { nhan: "Lý do 2", ten: "Mọi thứ là file của bạn", t: "Sổ `CLAUDE.md`, skill, script đều mở ra đọc, sửa, sao lưu, gửi đồng nghiệp được." },
        { nhan: "Lý do 3", ten: "Thấy và quay lại được", t: "Xem và duyệt từng bước. Sửa hỏng thì còn mốc để quay về." } ] },
      { k: "doc", t: "Cách giao việc, skill, connector học trong khóa này vẫn dùng được khi bạn làm bên Chat." } ] },

    { slide: "S14", de: "[[Claude in Chrome]]", khoi: [
      { k: "sodo", ten: "tuyen", hang: [
        { nut: ["Bạn nhờ", "Claude in Chrome", "Trang web"], ghi: "Đọc trang, bấm nút, điền ô giúp bạn" },
        { nut: ["Claude Code", "Claude in Chrome", "Trang web"], ghi: "Đang làm trong Code cũng gọi được Chrome" } ] },
      { k: "y", ds: [
        "Là tiện ích cài thêm vào trình duyệt Chrome.",
        "Mở ở khung bên cạnh trang web, hoặc gọi từ Claude Code.",
        "Cần gói Claude trả phí." ] },
      { k: "doc", t: "Cách cài và các bước dùng đầu tiên có ở [trang hướng dẫn của Anthropic](https://support.claude.com/en/articles/12012173-get-started-with-claude-in-chrome)." } ] },

    { slide: "S15", de: "Dùng Claude in Chrome [[cho an toàn]]", khoi: [
      { k: "luu", nhan: "Cần nhớ trước tiên", t: "Claude dùng luôn những tài khoản bạn đang đăng nhập trên Chrome." },
      { k: "doi",
        trai: { nhan: "Nên", ten: "Làm thế này", ds: ["Chỉ cho phép những trang mình tin", "Xem lại trước khi gửi"], nhanManh: true },
        phai: { nhan: "Tránh", ten: "Anthropic khuyên không dùng với", ds: ["Trang ngân hàng", "Hợp đồng", "Trang về sức khỏe", "Tài khoản công việc có dữ liệu nhạy cảm"], xau: true } } ] },

    { slide: "S16", de: "Làm thử: [[bài 2]]", khoi: [ { k: "bt", ds: ["BT2.1"] } ] }
  ]
});

BAI.push({
  ma: "L03", phan: 1, ten: "Để Claude dạy bạn và tư duy AI First", ngan: "Để Claude dạy bạn", nhan: "Tự học", phut: 11, video: "22:16",
  mota: "Không cần học hết rồi mới dùng. Kẹt ở đâu thì hỏi chính Claude ở đó.",
  trang: [
    { slide: "S17", de: "Kẹt ở đâu, [[hỏi Claude]] ở đó", khoi: [
      { k: "sodo", ten: "vong", nut: ["Làm", "Kẹt", "Hỏi Claude", "Hiểu"], giua: "Học trong lúc làm", chu: [
        "Làm: giao cho Claude một việc thật.",
        "Kẹt: gặp lỗi, hoặc một chữ lạ.",
        "Hỏi: dán lỗi hay chữ đó vào, hỏi nghĩa là gì.",
        "Hiểu rồi làm tiếp. Lần sau tự làm được." ] },
      { k: "the", cot: 3, ds: [
        { nhan: "Vai 1", ten: "Tư vấn viên", t: "Phỏng vấn bạn, rồi đề xuất 5 việc nên giao cho Claude trước." },
        { nhan: "Vai 2", ten: "Gia sư", t: "Giải thích chữ lạ bằng ví dụ trong nghề bạn, rồi hỏi lại xem bạn hiểu chưa." },
        { nhan: "Vai 3", ten: "Hỗ trợ IT", t: "Nhìn ảnh chụp lỗi, nói lỗi gì, vì sao, cần làm gì." } ] },
      { k: "tieu", t: "Vai 1: chọn việc nên giao", san: false },
      { k: "doc", t: "Chưa biết nên tự động hóa việc gì thì đừng đoán, để Claude phỏng vấn. Sau vài câu hỏi, nó đưa ra năm việc, kèm số giờ mỗi tuần. Bạn tự kiểm lại bằng ba dấu hiệu: việc **lặp lại đều** hằng ngày hay hằng tuần, **có quy tắc** nên lần nào cũng làm các bước giống nhau, và **diễn ra trên máy tính** như file, email, bảng tính. Phép thử cuối: làm xong có tiết kiệm thời gian, thêm tiền, hay giúp được khách không? Lời nhắn để Claude phỏng vấn nằm ở BT3.3 cuối bài." },
      { k: "tieu", t: "Vai 2: hỏi để hiểu", san: false },
      { k: "doc", t: "Gặp chữ như API, script, commit thì hỏi ngay, đừng ngại câu hỏi ngớ ngẩn. Chưa hiểu thì bảo nó giải thích lại theo cách khác. Đang làm dở mà muốn hỏi thêm thì mở side chat (`Ctrl + ;` trên Windows, `Cmd + ;` trên Mac), hỏi ở đó thì việc đang chạy không bị ảnh hưởng." },
      { k: "lenh", ma: "P03", san: false },
      { k: "tieu", t: "Vai 3: gỡ lỗi", san: false },
      { k: "doc", t: "Không cần hiểu lỗi mới sửa được. Chụp màn hình hoặc chép nguyên dòng lỗi, dán vào, để Claude giải thích rồi bạn quyết có cho sửa hay không. Muốn nó kiểm tra phần cài đặt thì gõ `/doctor`. Trong video, Nhật Anh gửi ảnh chụp một trang web nhờ chỉ chỗ lấy API key, Claude nhìn ảnh và chỉ đúng nút cần bấm." },
      { k: "lenh", ma: "P04", san: false } ] },

    { slide: "S18", kieu: "tt", de: "Tư duy [[AI First]]", hinh: { ma: "S18", alt: "Một bạn nhân viên chỉ tay về phía trước, robot AI đứng cạnh cầm bảng ghi việc" }, khoi: [
      { k: "doi", gon: true,
        trai: { nhan: "Trước đây", ten: "“Mình làm thế nào?”", ds: [] },
        phai: { nhan: "Giờ hỏi trước", ten: "“AI làm được không?”", ds: [], nhanManh: true } },
      { k: "the", cot: 2, so: true, ds: [
        { ten: "Hỏi", t: "Việc này AI làm được không?" },
        { ten: "Giao", t: "Nói rõ mục tiêu, đầu ra." },
        { ten: "Kiểm", t: "Xem lại, chỉnh lại, rồi dùng." },
        { ten: "Giữ phần người", t: "Chọn, quyết, chịu trách nhiệm." } ] },
      { k: "chot", t: "Không phải việc gì cũng dùng AI. Việc cần phán đoán, quan hệ thì **người làm**." } ] },

    { slide: "S19", de: "Làm mẫu: tóm tắt [[3 biên bản họp]]", khoi: [
      { k: "sodo", ten: "chang", ds: [
        { ten: "Chọn thư mục", t: "`thuc-hanh-bien-ban` trong thẻ Code" },
        { ten: "Dán lời nhắn", t: "P01 bên dưới" },
        { ten: "Claude đọc 3 file", t: "09/11, 23/11, 07/12" },
        { ten: "Mở kết quả", t: "`tom-tat-hop.md`" } ] },
      { k: "doc", t: "Ba biên bản này là giả sử: công ty giả, sản phẩm giả, người ghi theo mã như KT01, QC01. Cả ba cuộc họp cùng bàn về một lô cao trà xanh TX-01 không đạt. Để ý hai việc bạn **không phải làm**: tải file lên và chép kết quả về. File tóm tắt nằm sẵn trên máy. Đuôi `.md` là kiểu file chữ đơn giản AI hay dùng, mở bằng Notepad cũng đọc được." },
      { k: "lenh", ma: "P01" },
      { k: "doc", t: "Trong video, làm xong Nhật Anh hỏi tiếp bằng giọng nói xem việc nào đã quá hạn. Claude liệt kê bảy việc, xếp theo hạn chót. Bạn cũng hỏi tiếp được như vậy, không cần mở lại từng biên bản." } ] },

    { slide: "S20", de: "Làm thử: [[3 biên bản họp]]", khoi: [
      { k: "bt", ds: ["BT3.1"] } ] },

    { slide: "S20", de: "Đối chiếu với [[kết quả mẫu]]", khoi: [
      { k: "bang", ma: "dapan", dau: ["Mục", "Phải có"], hang: [
        ["Đã quyết", "Tạm giữ lô TX-01, chưa xuất hàng. Cô riêng từng mẻ, không gộp. Từ 24/11 khuấy đều rồi lấy mẫu ở 3 vị trí. Xử lý lại lô TX-01 từ 14/12. Chuyển từ thí nghiệm ra sản xuất phải có biên bản bàn giao đủ ba bên ký."],
        ["Việc cần làm", "KT01: hướng dẫn lấy mẫu, hạn **11/12** (dời từ 30/11). SX01: xử lý lại lô, hạn 18/12. QC01: kiểm tra thành phẩm, hạn 22/12. KT01: mẫu biên bản bàn giao, hạn 25/12."],
        ["Đã xong", "QC01 kiểm tra lại mẫu lưu. SX01 chỉnh thiết bị cô. NC01 chạy thử quy mô nhỏ."],
        ["Còn bỏ ngỏ", "Chi phí xử lý lại lô. Có áp dụng cách này cho sản phẩm khác không."] ] },
      { k: "luu", nhan: "Chỗ dễ sai", t: "Hạn của hướng dẫn lấy mẫu đã đổi ở cuộc họp thứ ba, phải lấy hạn mới. Câu chữ khác mẫu thì không sao, nhưng quyết định và hạn chót phải khớp." },
      { k: "tieu", t: "Làm ở nhà", san: false },
      { k: "bt", ds: ["BT3.2", "BT3.3"], san: false } ] }
  ]
});

/* ===================== PHẦN 2. AN TOÀN ===================== */
BAI.push({
  ma: "L04", phan: 2, ten: "File, thư mục và quyền", ngan: "File và quyền", nhan: "Quyền", phut: 5, video: "34:21",
  mota: "Claude vào được đâu, khi nào phải hỏi bạn, và lỡ tay thì lấy lại được gì.",
  trang: [
    { slide: "S21", de: "Thư mục là [[căn phòng]]", khoi: [
      { k: "sodo", ten: "tuyen", hang: [
        { nut: ["Claude", "Bàn lễ tân", "Thư mục"], ghi: "**Đọc file:** đi thẳng vào" },
        { nut: ["Claude", "Hỏi bạn trước", "Thư mục"], ghi: "**Tạo, sửa file, chạy lệnh:** dừng ở lễ tân", dung: true },
        { nut: ["Claude", "Bị chặn", "Thư mục"], ghi: "**Việc nguy hiểm:** không cho qua", chan: true } ],
        chu: [
          "Claude chỉ được vào một căn phòng, là thư mục bạn đã chọn. Đọc thì cứ đi thẳng.",
          "Muốn thay đổi gì thì qua bàn lễ tân. Chế độ quyền quyết định lễ tân dễ hay khó.",
          "Việc nguy hiểm thì bị chặn lại." ] },
      { k: "doc", t: "Mở thẻ Code là phải chọn một thư mục, và Claude chỉ làm trong đó. Chọn đúng thư mục của việc đang làm, đừng chọn cả Desktop hay cả ổ đĩa." },
      { k: "tieu", t: "Claude đọc được gì", san: false },
      { k: "y", san: false, ds: [
        "PDF, Excel, Word, ảnh, file chữ. Không cần đổi định dạng.",
        "Gõ `@` rồi tên file, hoặc kéo thả file vào ô chat.",
        "Kết quả nằm ngay cạnh file gốc." ] },
      { k: "doc", t: "PDF, ảnh, file chữ thì Claude đọc trực tiếp. Excel và Word thì nó thường chạy một đoạn script nhỏ để mở, nên có lúc sẽ xin cài thêm công cụ. Chưa hiểu công cụ đó là gì thì hỏi lại trước khi bấm đồng ý." },
      { k: "chot", t: "Gõ `@tên-file` để chỉ đúng file. Đừng mở cả ổ đĩa.", chi: "san" } ] },

    { slide: "S22", de: "Bốn [[chế độ quyền]]", khoi: [
      { k: "sodo", ten: "quyen" },
      { k: "doc", t: "Chọn chế độ ở ô cạnh nút gửi. Nhật Anh khuyên dùng **Auto** cho hầu hết việc: Claude tự làm, có thêm một bộ kiểm tra chạy nền xem từng việc có đúng ý bạn không. Làm với file quan trọng, muốn duyệt từng thay đổi thì chuyển sang **Manual**." },
      { k: "luu", nhan: "Bypass permissions", t: "Làm mọi thứ không hỏi, mặc định tắt. Đã có người mất file, mất cả ổ đĩa. Anthropic khuyên chỉ dùng trong môi trường tách biệt như máy ảo." } ] },

    { slide: "S23", de: "Lỡ tay thì [[hoàn tác]]", khoi: [
      { k: "go", ds: ["/rewind", "Esc"] },
      { k: "doi",
        trai: { nhan: "Lấy lại được", ten: "File Claude đã sửa, đã tạo", ds: ["Gõ `/rewind`, hoặc nhấn Esc hai lần", "Chọn quay về trước lúc hỏng"], nhanManh: true },
        phai: { nhan: "Không lấy lại được", ten: "Việc đã ra khỏi tay", ds: ["File bị xóa hay chuyển bằng lệnh", "Email đã gửi đi"], xau: true } },
      { k: "chot", t: "Việc quan trọng thì **làm trên bản sao**." } ] }
  ]
});

BAI.push({
  ma: "L05", phan: 2, ten: "Dữ liệu và quyền riêng tư", ngan: "Dữ liệu riêng tư", nhan: "Dữ liệu", phut: 5, video: "38:20",
  mota: "File nào rời khỏi máy bạn, và sáu thói quen giữ dữ liệu.",
  trang: [
    { slide: "S24", de: "File nào Claude đọc là file [[được gửi đi]]", khoi: [
      { k: "sodo", ten: "tuyen", dauCot: ["Máy của bạn", "Máy chủ Anthropic"], hang: [
        { nut: ["File Claude mở", "Xử lý"], ghi: "Gửi đi, rồi câu trả lời quay về", ve: true },
        { nut: ["File không mở", ""], ghi: "Nằm yên trên máy", o: true },
        { nut: ["`.env`: mật khẩu, key", ""], ghi: "Ở lại, và dặn Claude không đọc", o: true },
        { nut: ["Khách hàng thành KH001", "Phân tích"], ghi: "Ẩn danh trước, rồi mới gửi", ve: true } ],
        chu: [
          "Claude không chạy trên máy bạn. Mở file nào thì nội dung file đó được gửi tới Anthropic để xử lý.",
          "File nó không mở thì không đi đâu cả.",
          "Mật khẩu và API key cất trong file `.env`.",
          "Dữ liệu khách thì đổi tên thành mã trước đã." ] },
      { k: "luu", nhan: "API key là gì", t: "Như thẻ thành viên có gắn tiền. Ai cầm được key thì tiêu được tiền trong tài khoản của bạn." },
      { k: "doc", t: "Claude chỉ gửi đi phần nó cần đọc cho việc đang làm. Vậy cách giữ đơn giản nhất là đừng để thứ nhạy cảm nằm trong thư mục mà nó đang mở." } ] },

    { slide: "S25", de: "[[Sáu thói quen]] giữ dữ liệu", khoi: [
      { k: "y", so: true, cot: 2, ds: [
        "Nhớ: Claude đọc file nào, file đó được gửi đi.",
        "Tắt công tắc huấn luyện: Settings > Privacy > **“Help improve our AI models”**.",
        "Mật khẩu, API key để trong `.env`, không dán vào chat.",
        "Chỉ mở thư mục mà việc cần.",
        "Thay tên, số điện thoại, email khách bằng mã.",
        "Connector và MCP: chỉ cài từ nguồn mình tin." ] },
      { k: "sodo", ten: "andanh" },
      { k: "doc", t: "Công tắc huấn luyện quyết định Anthropic có được dùng cuộc trò chuyện của bạn để dạy các model sau này hay không. Tắt đi thì Claude vẫn làm tốt như cũ. Bảng khách hàng muốn đưa Claude phân tích thì đổi tên thành KH001, KH002 trước." } ] },

    { slide: "S26", de: "Làm thử: [[bài 5]]", khoi: [ { k: "bt", ds: ["BT5.1", "BT5.2"] } ] }
  ]
});

/* ===================== PHẦN 3. GIAO VIỆC VÀ SKILL ===================== */
BAI.push({
  ma: "L06", phan: 3, ten: "Giao việc: cách của Nhật Anh và cách của thầy Tuấn", ngan: "Giao việc", nhan: "Giao việc", phut: 15, video: "43:15",
  mota: "Lời giao đủ năm phần, bốn câu thần chú, sáu cách dạy AI hiểu mình, và lúc nào dùng cách nào.",
  trang: [
    { slide: "S27", de: "Giao việc như cho [[nhân viên giỏi]] mới vào", khoi: [
      { k: "sodo", ten: "nguoimoi", chu: [
        "Người mới giỏi thật, nhưng chưa biết sếp thích báo cáo dài hay ngắn.",
        "Chưa biết khách hay hỏi gì.",
        "Chưa biết file nào là bản mới nhất.",
        "Claude cũng vậy. Bạn kể thì nó mới biết." ] },
      { k: "chot", t: "Kết quả dở phần lớn vì **lời giao thiếu thông tin**, không phải vì Claude kém." } ] },

    { slide: "S28", de: "Lời giao đủ [[năm phần]]", khoi: [
      { k: "sodo", ten: "phieu", ds: [
        { ten: "Bối cảnh", hoi: "Mình là ai, việc này để làm gì", vd: "Mình là trưởng nhóm. Sếp vắng ba buổi họp về lô TX-01." },
        { ten: "Mục tiêu", hoi: "Cần kết quả gì", vd: "Một trang tóm tắt để sếp nắm chuyện trong hai phút." },
        { ten: "Ràng buộc", hoi: "Điều phải giữ", vd: "Chỉ dùng thông tin trong biên bản. Gọi người theo mã." },
        { ten: "Ví dụ", hoi: "Một mẫu, nếu có", vd: "QC01: kiểm tra thành phẩm, hạn 22/12." },
        { ten: "Thế nào là xong", hoi: "Làm sao biết là đạt", vd: "Dưới một trang, việc nào cũng có người và hạn chót." } ] },
      { k: "doc", t: "Mỗi phần một hai câu là đủ. Phần dễ quên nhất là phần cuối, mà lại đáng tiền nhất: nói rõ thế nào là xong thì Claude tự kiểm được bài của nó trước khi đưa bạn. Việc đơn giản thì cứ hỏi thẳng. Việc càng quan trọng càng nên đủ năm phần." },
      { k: "lenh", ma: "P10", san: false },
      { k: "doc", t: "Không cần học thuộc. Cất khung này ở chỗ dễ lấy, có việc mới thì điền từ trên xuống, dòng nào không cần thì xóa." } ] },

    { slide: "S29", de: "Giao [[sơ sài]] và giao [[đủ]]", khoi: [
      { k: "doi",
        trai: { nhan: "Sơ sài", ten: "“Tóm tắt giúp mình mấy biên bản họp trong này.”", ds: ["Tóm tắt cho ai đọc? Claude phải đoán", "Dài bao nhiêu? Phải đoán", "Chia thế nào? Phải đoán"], xau: true },
        phai: { nhan: "Đủ năm phần", ten: "Trả lời sẵn những câu trên", ds: ["Gửi sếp, người vắng cả ba buổi", "Một trang, chia ba phần", "Mỗi việc có người phụ trách và hạn chót"], nhanManh: true } },
      { k: "doc", t: "Lời giao sơ sài vẫn chạy được, nhưng ra bản nào là hên xui. Thử cả hai trên cùng bộ ba biên bản ở bài 3 rồi đặt hai kết quả cạnh nhau, bạn sẽ thấy ngay." },
      { k: "lenh", ma: "P09", san: false },
      { k: "lenh", ma: "P25" } ] },

    { slide: "S30", de: "Góp ý sao cho Claude [[sửa đúng]]", khoi: [
      { k: "bang", dau: ["Đừng nói", "Hãy nói"], hang: [
        ["“Chữ to hơn chút”", "“Chữ **to hơn 20%**”"],
        ["Năm chỗ cần sửa trong một tin nhắn", "**Mỗi tin một thay đổi**, để biết cái nào sửa được gì"],
        ["“Làm luôn bản đầy đủ”", "**Làm nhỏ trước**, đúng rồi thêm dần"],
        ["Gõ từng chữ", "**Nói**, vừa nhanh vừa kể được nhiều bối cảnh hơn"] ] },
      { k: "chot", t: "Bạn cầm lái, Claude làm." } ] },

    { slide: "S31", kieu: "tt", de: "[[Bốn câu]] thần chú", hinh: { ma: "S31", alt: "Bạn nhân viên trao tập hồ sơ cho robot AI, robot nhận rồi chạy đi làm" }, khoi: [
      { k: "the", cot: 2, so: true, ds: [
        { ten: "Bạn làm được không?", t: "Hỏi AI trước khi tự làm." },
        { ten: "Bạn làm thế nào?", t: "Biết cách nó làm, kiểm soát rủi ro." },
        { ten: "Bạn làm đi.", t: "Giao hẳn. Câu quan trọng nhất, vì nhiều người dừng ở câu 2 rồi tự làm.", nhanManh: true },
        { ten: "Bạn tìm cách đi.", t: "Cách này không được thì đổi cách khác, không trả việc lại." } ] },
      { k: "doc", t: "Cuối mỗi lần giao, dặn thêm một câu: cứ làm, chỗ nào cần xin phép hoặc không chắc thì hỏi, làm không được thì tìm cách khác. Chép câu dưới đây dán vào cuối lời giao." },
      { k: "lenh", ma: "TT6.2" },
      { k: "chot", t: "Dữ liệu quan trọng, việc không quay lại được: **mình giữ quyền quyết cuối**." } ] },

    { slide: "S32", kieu: "tt", de: "[[Sáu cách]] dạy AI hiểu mình", hinh: { ma: "S32", alt: "Bạn nhân viên ngồi kể chuyện cho robot AI nghe, phía trên là tài liệu, ảnh, đường link và bản đồ" }, khoi: [
      { k: "doc", t: "AI giỏi, nhưng chưa biết gì về mình. Phải cho nó biết trước đã, rồi hãy giao việc." },
      { k: "the", cot: 2, so: true, ds: [
        { ten: "Kể cho nó nghe", t: "Công việc, thói quen, cách mình làm." },
        { ten: "Đưa tài liệu cho nó đọc", t: "PDF, Word, Excel, ảnh, video." },
        { ten: "Gửi link, ảnh chụp", t: "Link Drive, Google Sheet, ảnh màn hình." },
        { ten: "Chỉ chỗ cho nó tự tìm", t: "Trang web, phần mềm, tài khoản cần lấy số." },
        { ten: "Cho xem mẫu", t: "Mẫu mình ưng, thêm cả mẫu mình không thích." },
        { ten: "Mượn kinh nghiệm người khác", t: "Cài skill người có nghề đã đóng gói sẵn." } ] } ] },

    { slide: "S33", de: "[[Hai cách giao việc]], đặt cạnh nhau", khoi: [
      { k: "bang", ma: "hai-cach", dau: ["", "Nhật Anh", "Thầy Tuấn"], hang: [
        ["Cách giao", "Một lời giao đủ năm phần", "Bốn câu ngắn, hỏi rồi giao"],
        ["Bối cảnh", "Viết ngay trong lời giao", "Nói ngắn, bộ não thứ hai bổ sung phần còn lại"],
        ["Kiểm kết quả", "Nói trước thế nào là xong để Claude tự kiểm", "Người giao xem lại, chỉnh lại rồi dùng"],
        ["Khi chưa đạt", "Góp ý bằng con số, mỗi lần một thay đổi", "Bảo AI tìm cách khác. Lỗi lặp lại thì viết thành quy tắc"] ] },
      { k: "chot", t: "Giống nhau: coi AI như nhân viên, và **người giao chịu trách nhiệm** về kết quả." } ] },

    { slide: "S34", de: "Làm thử: [[bài 6]]", khoi: [ { k: "bt", ds: ["BT6.1", "BT6.2"] } ] }
  ]
});

BAI.push({
  ma: "L07", phan: 3, ten: "Skills", ngan: "Skills", nhan: "Skills", phut: 7, video: "46:14",
  mota: "Quy trình chuẩn Claude cất trên kệ, cần thì mở ra, lần nào cũng ra cùng một kiểu.",
  trang: [
    { slide: "S35", de: "Skill là [[hộp thẻ công thức]]", khoi: [
      { k: "sodo", ten: "hopthe", the: ["Tóm tắt video", "Biên tập tiếng Việt", "Thuyết trình quy trình", "Làm báo cáo", "Đọc PDF"], chon: 2, chu: [
        "Mỗi skill là một thẻ công thức cất trong hộp.",
        "Claude chỉ đọc nhãn ngoài, chưa mở thẻ nào.",
        "Có việc mới: “File quy trình này, làm thành bài thuyết trình.”",
        "Claude rút đúng thẻ, mở ra. Các bước nằm sẵn trong đó.",
        "Làm theo thẻ, ra bài thuyết trình.",
        "Lần sau đưa file quy trình khác, vẫn thẻ đó, vẫn cùng một mẫu." ] },
      { k: "doc", t: "Trong công ty, một quy trình chuẩn giúp người mới làm đúng mà không phải hỏi lại. Skill cũng vậy, chỉ khác là viết cho Claude đọc: có các bước, có mẫu kết quả, đôi khi kèm một script để tính cho chắc." },
      { k: "doc", t: "Vì chỉ đọc nhãn, bạn có vài chục skill cũng không làm nặng cuộc trò chuyện. Thường thì Claude tự chọn đúng thẻ. Muốn gọi thẳng thì gõ dấu `/` rồi tên skill." } ] },

    { slide: "S36", de: "CLAUDE.md hay skill, [[khi nào thì làm]]", khoi: [
      { k: "doi",
        trai: { nhan: "CLAUDE.md", ten: "Luôn áp dụng", ds: ["Mở phiên nào Claude cũng đọc trước tiên", "Thói quen làm việc của bạn: xưng hô, giọng viết, quy ước", "Nên viết ngắn"] },
        phai: { nhan: "Skill", ten: "Mở khi cần", ds: ["Chỉ mở khi có việc liên quan", "Một việc cụ thể, có các bước riêng", "Dài cũng được, kèm file mẫu và script"], nhanManh: true } },
      { k: "chot", t: "Làm hai lần, giải thích hai lần thì **lưu thành skill**." },
      { k: "doc", t: "Dấu hiệu nên làm skill: việc có các bước cố định, và kết quả lần nào cũng theo cùng một mẫu. CLAUDE.md sẽ nói kỹ ở [bài 10](#/L10)." } ] },

    { slide: "S37", de: "[[Lấy skill]] ở đâu", khoi: [
      { k: "the", cot: 3, ds: [
        { nhan: "Có sẵn", ten: "Trong Claude", t: "Bộ Excel, Word, PowerPoint, PDF của Anthropic và nhiều bộ khác trong mục Customize." },
        { nhan: "Tự làm", ten: "Từ việc vừa xong", t: "Làm xong một việc với Claude, rồi bảo nó lưu lại. Bài 8 làm đúng như vậy." },
        { nhan: "Cộng đồng", ten: "Người khác chia sẻ", t: "Thường nằm trên GitHub. Dán link, nhờ Claude cài. Chỉ lấy từ nguồn tin được." } ] },
      { k: "tieu", t: "Ba skill Nhật Anh dùng mỗi tuần", san: false },
      { k: "y", san: false, ds: [
        "**Tóm tắt video YouTube:** dán link, nhận bản tóm tắt có mốc thời gian.",
        "**Biên tập tiếng Việt:** sửa câu dịch máy, câu cứng, câu lủng củng.",
        "**Làm báo cáo:** lần nào cũng một mẫu, một cách kiểm số liệu." ] },
      { k: "doc", t: "Trong video, anh mở xem bộ Small Business dành cho doanh nghiệp nhỏ. Sau đó anh dán link GitHub của một skill cộng đồng, bảo Claude cài, mở phiên mới rồi nhờ nó rút ra phong cách thiết kế của trang Stripe: màu, kiểu chữ, độ bo góc. Lúc cài có hỏi quyền, và skill vừa cài chỉ có hiệu lực từ phiên sau." },
      { k: "tieu", t: "Cài bộ document-skills", san: false },
      { k: "y", san: false, so: true, ds: [
        "Trong thẻ Code, bấm nút **+** cạnh ô chat, chọn **Plugins**, rồi **Add plugin**.",
        "Tìm **document-skills** của Anthropic, bấm cài.",
        "Từ giờ nhờ làm file Word, Excel, PowerPoint thì Claude tự mở đúng skill." ] },
      { k: "go", san: false, ds: ["/skills", "/plugin marketplace add anthropics/skills", "/plugin install document-skills@anthropic-agent-skills"] } ] },

    { slide: "S38", de: "Làm thử: [[bài 7]]", khoi: [ { k: "bt", ds: ["BT7.1", "BT7.2"] } ] }
  ]
});

BAI.push({
  ma: "L08", phan: 3, ten: "Việc 1: file quy trình thành bài thuyết trình, rồi thành skill", ngan: "Việc 1: bài thuyết trình", nhan: "Việc 1", phut: 20, video: "55:45",
  mota: "Lần đầu làm cùng Claude cho đến khi ưng, rồi lưu cách làm đó lại để lần sau chỉ cần đưa file mới.",
  trang: [
    { slide: "S39", de: "Từ một lần làm tốt đến [[một skill]]", khoi: [
      { k: "sodo", ten: "chang", doc: true, ds: [
        { ten: "Giao việc kèm mẫu", t: "File quy trình và vài bài đã làm" },
        { ten: "Chỉnh giữa chừng", t: "Chốt chỗ chưa rõ, sửa chỗ lệch" },
        { ten: "Nghiệm thu", t: "Bắt Claude nói chỗ nào chưa chắc" },
        { ten: "Tạo skill", t: "Lưu cách làm đã chốt" },
        { ten: "Chạy với file mới", t: "Gửi file, gọi skill" } ] },
      { k: "doc", t: "Đây là việc lớn đầu tiên của khóa, ghép lại những gì đã học: file trong thư mục, chế độ quyền, lời giao đủ, và skill. Trong video, Nhật Anh làm với file Excel bán hàng. Ở đây mình kể theo việc khác nhưng cùng năm bước: từ một file Word quy trình vận hành thiết bị, làm ra bài thuyết trình cho người vận hành." },
      { k: "chot", t: "Skill giữ lại **cách làm đã chốt**, để lần nào cũng ra cùng một kiểu." } ] },

    { slide: "S40", de: "Bước 1 và 2: giao [[kèm mẫu]], chỉnh giữa chừng", khoi: [
      { k: "the", cot: 2, ds: [
        { nhan: "Bước 1", ten: "Giao việc kèm mẫu", t: "Gửi 3 file quy trình cùng 3 bài PowerPoint đã làm từ chính các file đó, để Claude học cách trình bày. Rồi gửi file quy trình mới, nhờ làm cùng kiểu." },
        { nhan: "Bước 2", ten: "Chỉnh giữa chừng", t: "File gốc ghi một thông số ở hai chỗ không giống nhau. Người làm chốt một mức, Claude sửa theo. Claude tự xem từng slide, thấy chữ đè lên hộp cảnh báo thì dựng lại." } ] },
      { k: "doc", t: "Cho xem mẫu nhanh hơn tả bằng lời. Có ba cặp trước và sau, Claude tự thấy bìa ra sao, một slide bao nhiêu chữ, hình đặt ở đâu." },
      { k: "doc", t: "Giữa chừng Claude có thể xin cài thêm công cụ như Python. Đừng bấm vội, hỏi nó: công cụ này là gì, cài vào có ảnh hưởng gì tới máy không. Hiểu rồi mới cho phép. Đó chính là vòng làm, kẹt, hỏi, hiểu ở [bài 3](#/L03)." } ] },

    { slide: "S41", de: "Bước 3: [[nghiệm thu]]", khoi: [
      { k: "sodo", ten: "nghiemthu", chu: [
        "Bản đầu ra 27 slide có hình, cùng bìa, màu, cách đánh số với các bài mẫu.",
        "Hai con số trong file gốc không khớp nhau.",
        "Số mục trong file gốc bị nhảy và bị trùng.",
        "Chú thích ảnh là do Claude tự đặt." ] },
      { k: "chot", t: "Đừng tin kết quả **chưa kiểm tra**. Bắt Claude chỉ ra nó đã đổi gì, chỗ nào chưa chắc." },
      { k: "doc", t: "Hai chỗ đầu nằm sẵn trong file gốc, chỗ thứ ba do Claude tự thêm. Không hỏi thì cả ba đi thẳng vào bài giảng. Vì vậy trong lời giao nên có câu: thấy chỗ nào trong file chưa khớp thì ghi ra cho mình quyết." },
      { k: "doc", t: "Lần thứ hai, gửi thêm một file quy trình khác và chỉ nói làm tương tự, Claude ra 30 slide cùng kiểu. Ngắn gọn được vậy là vì vẫn ở phiên cũ. Mở phiên mới thì phải gửi mẫu và dặn lại từ đầu. Đó là lúc cần tới skill." } ] },

    { slide: "S42", de: "Bước 4: [[tạo skill]]", khoi: [
      { k: "sodo", ten: "tepskill" },
      { k: "doc", t: "Nói Claude gom cách làm của hai lần vừa rồi thành một skill. Nó viết ra một file `SKILL.md`, bạn mở đọc được, nhưng không cần sửa tay: chỗ nào chưa ưng thì nói, Claude tự sửa file đó. Lúc gom lại mới phát hiện lời giảng của hai bài trước có đoạn chép lặp từ bài mẫu, nên skill có thêm một bước kiểm lời giảng." } ] },

    { slide: "S43", de: "Bước 5: chạy với [[file mới]]", khoi: [
      { k: "sodo", ten: "chang", ds: [
        { ten: "Mở phiên mới", t: "Để chắc Claude không dựa vào chuyện cũ" },
        { ten: "Gửi file quy trình", t: "File chưa từng có bài thuyết trình" },
        { ten: "Gọi skill", t: "`/thuyet-trinh-quy-trinh`" },
        { ten: "Ra 29 slide cùng kiểu", t: "Mỗi slide một lời giảng" } ] },
      { k: "doc", t: "Lần chạy thử này dùng file quy trình thứ ba. Không phải gửi mẫu lại, không phải dặn lại." },
      { k: "chot", t: "Người làm **vẫn phải đọc lại** trước khi dùng." } ] },

    { slide: "S44", de: "Làm thử: [[file của mình]] thành bài thuyết trình", khoi: [
      { k: "bt", ds: ["BT8.1"] },
      { k: "tieu", t: "Làm tiếp ở nhà", san: false },
      { k: "bt", ds: ["BT8.2", "BT8.3"], san: false } ] }
  ]
});

BAI.push({
  ma: "L09", phan: 3, ten: "Artifacts: kết quả có đường link riêng", ngan: "Artifacts", nhan: "Artifacts", phut: 4, video: "1:06:30",
  mota: "Gửi một đường link thay cho file đính kèm. Chỉ mình bạn xem được, tới khi bạn chia sẻ.",
  trang: [
    { slide: "S45", de: "[[Artifact]] là gì", khoi: [
      { k: "sodo", ten: "chang", ds: [
        { ten: "Làm trên máy bạn", t: "Claude soạn xong kết quả" },
        { ten: "Đưa lên claude.ai", t: "Thành một trang có link riêng" },
        { ten: "Chỉ mình bạn xem", t: "Đó là mặc định" },
        { ten: "Chọn người được xem", t: "Sếp, đồng nghiệp, khách hàng" } ] },
      { k: "the", cot: 4, ds: [
        { ten: "Slide", t: "Trình chiếu ngay, hoặc tải về dạng .pptx, PDF" },
        { ten: "Tài liệu", t: "Kế hoạch, biên bản, người khác góp ý ngay trên trang" },
        { ten: "Thiết kế", t: "Bản mẫu màn hình của app hay trang web" },
        { ten: "Trang web", t: "Bảng theo dõi, báo cáo, mở bằng trình duyệt" } ] },
      { k: "doc", t: "Người nhận mở link là xem được, trên máy tính hay điện thoại, không phải cài gì. Các loại có sẵn khác nhau tùy tài khoản. Không thấy loại slide thì nhờ Claude làm một trang web thường, rồi in ra PDF." } ] },

    { slide: "S46", de: "[[File]] hay [[artifact]]", khoi: [
      { k: "doi",
        trai: { nhan: "File trên máy", ten: "Cần sửa tiếp", ds: ["Mở và sửa bằng Word, Excel", "Gửi kèm email, Zalo", "Chỉ nằm trên máy bạn"] },
        phai: { nhan: "Artifact", ten: "Để người khác xem", ds: ["Một đường link, mở máy nào cũng được", "Riêng tư tới khi bạn chia sẻ", "Slide tải về được khi cần"], nhanManh: true } },
      { k: "luu", nhan: "Vẫn lưu trên claude.ai", t: "Thứ gì bạn đã quyết không đưa cho Claude ở bài 5 thì cũng đừng đưa vào artifact." },
      { k: "doc", t: "Thử với biên bản họp ngày 09/11 ở bài 3: dán lời nhắn dưới đây, Claude làm bộ slide khoảng năm trang và trả về một đường link chỉ mình bạn mở được. Mở thử trên điện thoại xem sao." },
      { k: "lenh", ma: "P26", san: false },
      { k: "doc", t: "Trong video, Nhật Anh mở lại báo cáo tháng 10 đã làm, và bộ quy chuẩn thiết kế cho kênh của anh: màu, hình, phông chữ, tất cả nằm trong một artifact." } ] }
  ]
});

/* ===================== PHẦN 4. BỘ NHỚ VÀ CHI PHÍ ===================== */
BAI.push({
  ma: "L10", phan: 4, ten: "Bộ nhớ: CLAUDE.md và ghi nhớ tự động", ngan: "Bộ nhớ CLAUDE.md", nhan: "Bộ nhớ", phut: 8, video: "1:07:52",
  mota: "Hôm qua dặn rồi, hôm nay mở phiên mới Claude lại quên. Cuốn sổ bàn giao giải quyết chuyện đó.",
  trang: [
    { slide: "S48", de: "CLAUDE.md là [[cuốn sổ bàn giao]]", khoi: [
      { k: "sodo", ten: "so", kieu: "mot", chu: [
        "Hôm qua: dặn đủ thứ, giấy tờ đầy bàn.",
        "Sáng nay mở phiên mới: bàn trống, Claude quên sạch.",
        "Nhưng cuốn sổ `CLAUDE.md` vẫn ở đó, và Claude đọc nó đầu tiên." ] },
      { k: "doc", t: "Ví dụ hôm qua bạn dặn trả lời bằng tiếng Việt, ngày viết kiểu 09/11/2026. Hôm nay mở phiên mới, nó lại không biết. Không phải nó lười, mà phiên nào cũng bắt đầu từ mặt bàn trống. Ghi vào `CLAUDE.md` thì lời dặn đi theo mọi phiên." },
      { k: "chot", t: "Phép thử: điều nào mình sẽ dặn **đồng nghiệp mới ngay ngày đầu** thì ghi vào sổ." } ] },

    { slide: "S49", de: "[[Hai cuốn]] sổ", khoi: [
      { k: "sodo", ten: "so", kieu: "hai", chu: [
        "Cuốn thứ nhất là của bạn, dùng cho mọi thư mục.",
        "Cuốn thứ hai nằm trong từng thư mục, chỉ dùng cho thư mục đó.",
        "Nói “nhớ giúp mình”, Claude tự ghi một tờ giấy nhớ.",
        "Lời dặn hôm nay được ưu tiên hơn sổ, nhưng chỉ cho lần đó." ] },
      { k: "doc", t: "Claude đọc cả hai cuốn. Dự án A và dự án B mỗi nơi một yêu cầu, nên mỗi thư mục có sổ riêng. Ghi nhớ tự động là những điều Claude tự ghi trong lúc làm, ví dụ một lỗi bạn vừa chỉ ra, hay một điều bạn dặn nó nhớ." },
      { k: "tieu", t: "Trong sổ của Nhật Anh có gì", san: false },
      { k: "y", san: false, ds: ["Anh là ai, đang làm những dự án nào.", "Cách nói chuyện: ngắn, kết luận trước, lý do sau.", "File nào để ở đâu, đặt tên thế nào.", "Việc nào phải hỏi trước: gửi gì cho khách, tiêu tiền."] } ] },

    { slide: "S50", de: "Ghi gì, [[không ghi gì]]", khoi: [
      { k: "doi",
        trai: { nhan: "Nên ghi", ten: "Cách mình làm việc", ds: ["Xưng hô, giọng viết", "Số và ngày viết kiểu nào", "Thư mục nào chứa gì", "Điều Claude không được làm"], nhanManh: true },
        phai: { nhan: "Không ghi", ten: "Để chỗ khác", ds: ["Việc chỉ làm một lần", "Quy trình dài: làm thành skill"], xau: true } },
      { k: "y", ds: [
        "Vài chục dòng là đủ. Dài quá thì Claude dễ sót.",
        "Sửa sổ xong, phiên sau mới áp dụng. Muốn áp dụng ngay thì gõ `/clear`.",
        "Chỉ dùng Claude thì `CLAUDE.md` là đủ. `AGENTS.md` là tên chung nhiều công cụ AI cùng đọc." ] },
      { k: "tieu", t: "Giữ sổ luôn ngắn", san: false },
      { k: "doc", t: "Sổ dài bao nhiêu thì phiên nào Claude cũng đọc bấy nhiêu, và nó không tự rút gọn. Dặn ngay trong sổ bằng lời nhắn dưới đây. Đây là lời dặn, không phải công tắc bắt buộc, nên thỉnh thoảng bạn vẫn gõ `/context`, nhìn dòng Memory files xem sổ đang chiếm bao nhiêu chỗ." },
      { k: "lenh", ma: "P27", san: false },
      { k: "tieu", t: "Dùng nhiều công cụ AI thì sao", san: false },
      { k: "doc", t: "Codex, Cursor, Gemini CLI, GitHub Copilot cùng đọc file `AGENTS.md`. Nếu bạn dùng thêm những công cụ đó, viết sổ vào `AGENTS.md`, còn `CLAUDE.md` chỉ để đúng một dòng `@AGENTS.md`. Sửa một chỗ, công cụ nào cũng đọc cùng một cuốn. Việc này cứ nhờ Claude làm." } ] },

    { slide: "S51", de: "Để Claude [[viết sổ giúp]]", khoi: [
      { k: "sodo", ten: "chang", ds: [
        { ten: "Dán P15", t: "Trả lời vài câu Claude hỏi" },
        { ten: "Thêm quy tắc", t: "P16: tiếng Việt, ngày, số" },
        { ten: "Gõ `/clear`", t: "Về lại mặt bàn trống" },
        { ten: "Hỏi thử", t: "Xem nó còn nhớ quy tắc không" },
        { ten: "P17, rồi `/memory`", t: "Xem điều Claude vừa ghi nhớ" } ] },
      { k: "doc", t: "Không cần tự viết từ trang trắng. Claude hỏi vài câu, viết một bản ngắn, bạn đọc lại rồi sửa chỗ chưa đúng. Còn một cách nữa là gõ `/init`: Claude nhìn những gì đang có trong thư mục rồi soạn nháp." },
      { k: "lenh", ma: "P15" },
      { k: "lenh", ma: "P16", san: false },
      { k: "lenh", ma: "VD10.3", san: false },
      { k: "lenh", ma: "P17", san: false } ] }
  ]
});

BAI.push({
  ma: "L11", phan: 4, ten: "Context window", ngan: "Context window", nhan: "Context window", phut: 4, video: "1:11:40",
  mota: "Claude làm việc trên một mặt bàn có hạn. Bàn đầy lên thế nào, và lúc nào nên dọn.",
  trang: [
    { slide: "S52", de: "[[Mặt bàn]] có giới hạn", khoi: [
      { k: "sodo", ten: "ban", chu: [
        "Đầu phiên, mặt bàn trống.",
        "Tin nhắn, file đã đọc, câu trả lời chồng dần lên.",
        "Bàn đầy thì Claude dễ quên, dễ nhầm. Một tờ giấy đọc dễ, cả trăm tờ thì khó.",
        "`/compact`: gom cả bàn thành một trang tóm tắt, rồi làm tiếp.",
        "`/clear`: dọn sạch cho việc mới. Cuốn sổ vẫn còn." ] },
      { k: "doc", t: "Bàn đầy Claude không dừng lại, nó chỉ làm kém đi: quên một yêu cầu bạn nói từ đầu phiên, hoặc lẫn hai file với nhau. Thấy nó bắt đầu lẫn là lúc nên dọn bàn. Tới một mức nào đó Claude cũng tự gom lại, nhưng tự mình dọn đúng lúc thì tốt hơn." } ] },

    { slide: "S53", de: "[[Ba lệnh]] dọn bàn", khoi: [
      { k: "go", ds: ["/context", "/compact", "/clear"] },
      { k: "doi",
        trai: { nhan: "/clear dọn khỏi bàn", ten: "Cuộc trò chuyện vừa rồi", ds: ["Tin nhắn, câu trả lời", "Nội dung file Claude đã đọc"] },
        phai: { nhan: "Vẫn còn nguyên", ten: "Mọi thứ trên máy bạn", ds: ["File trong thư mục", "Sổ, ghi nhớ, skill", "Cuộc cũ, mở lại bằng `/resume`"], nhanManh: true } },
      { k: "chot", t: "**Mỗi phiên một việc.**" },
      { k: "doc", t: "Nghỉ giữa một việc dài thì `/compact`. Sang việc khác hẳn thì `/clear`. Không file nào bị xóa." },
      { k: "tieu", t: "Đọc thử một kết quả /context", san: false },
      { k: "doc", t: "Gõ `/context` ở phiên làm báo cáo trong khóa gốc: bàn đầy hơn nửa, phần lớn do ba file Excel đã đọc và các lần chạy thử, còn `CLAUDE.md` và skill chỉ chiếm chút ít. Nhìn số mà chưa hiểu thì nhờ Claude nói lại bằng lời dễ hiểu." } ] }
  ]
});

BAI.push({
  ma: "L12", phan: 4, ten: "Token và prompt caching", ngan: "Token và bộ nhớ đệm", nhan: "Chi phí", phut: 5, video: "1:13:50",
  mota: "Vì sao có lúc hết hạn mức nhanh, vì sao tin nhắn sau giờ nghỉ lại chậm.",
  trang: [
    { slide: "S54", de: "Token là gì, vì sao [[phiên dài thì tốn]]", khoi: [
      { k: "sodo", ten: "token", chu: [
        "Token là mẩu chữ nhỏ mà Claude đọc. Hạn mức của gói cũng tính bằng token.",
        "Bạn gửi tin đầu tiên.",
        "Gửi tin thứ hai, Claude đọc lại cả tin thứ nhất.",
        "Tới tin thứ tư, nó đọc lại hết từ đầu. Phiên càng dài, mỗi tin càng tốn." ] },
      { k: "doc", t: "Ít người để ý chuyện này: giữa hai tin nhắn Claude không giữ gì trong đầu. Lần nào bạn nhắn, nó cũng nhận nguyên cuộc trò chuyện rồi mới trả lời." } ] },

    { slide: "S55", de: "[[Bộ nhớ đệm]]", khoi: [
      { k: "sodo", ten: "dem", chu: [
        "Phần cũ được cất sẵn, lần sau dùng lại: nhanh và rẻ hơn nhiều.",
        "Đổi model giữa chừng: đọc lại hết từ đầu, tính nguyên giá.",
        "Nghỉ khoảng một giờ: phần cất sẵn hết hạn, cũng phải đọc lại." ] },
      { k: "doi", san: false,
        trai: { nhan: "Làm mất bộ nhớ đệm", ten: "Tính lại từ đầu", ds: ["Đổi model giữa chừng", "Nghỉ khoảng một giờ", "Bật fast mode lần đầu trong phiên"], xau: true },
        phai: { nhan: "Không sao", ten: "Vẫn dùng lại được", ds: ["Đổi mức suy nghĩ", "Chuyển chế độ quyền", "Dùng skill, sửa file", "Thêm hay gỡ connector"], nhanManh: true } },
      { k: "doc", t: "Vì vậy tin nhắn đầu tiên sau giờ nghỉ trưa chậm hơn hẳn, còn các tin sau lại nhanh như cũ. Trong video, Nhật Anh đang ở phiên báo cáo tháng 10 thì thử đổi model, Claude hiện ngay cảnh báo rằng nó sẽ phải đọc lại toàn bộ và tốn thêm hạn mức." },
      { k: "chot", t: "Đổi model giữa chừng là **làm mất**. Đổi mức suy nghĩ thì **không sao**.", chi: "san" } ] },

    { slide: "S56", de: "[[Năm thói quen]] tiết kiệm", khoi: [
      { k: "y", so: true, ds: [
        "Chọn model ngay đầu phiên, đừng đổi giữa chừng.",
        "Mỗi phiên một việc. Xong thì gõ `/clear`.",
        "Tạm nghỉ giữa việc dài thì gõ `/compact`.",
        "Giữ `CLAUDE.md` ngắn, vì tin nào nó cũng được gửi kèm.",
        "Chỉ tên file cho Claude, thay vì dán cả đoạn dài vào chat." ] },
      { k: "go", ds: ["/usage"] },
      { k: "doc", t: "Có hai loại hạn mức: một loại tính theo mỗi khung 5 tiếng, một loại tính theo tuần. Lệnh `/usage` cho biết bạn đã dùng tới đâu, và bao nhiêu phần được lấy lại từ bộ nhớ đệm." } ] }
  ]
});

BAI.push({
  ma: "L13", phan: 4, ten: "Chọn đúng model cho đúng việc", ngan: "Chọn model", nhan: "Chọn model", phut: 5, video: "1:16:55",
  mota: "Model mạnh hơn thì chậm hơn và tốn hơn. Việc nhỏ không cần tới model mạnh nhất.",
  trang: [
    { slide: "S57", de: "Chọn [[đúng model]]", khoi: [
      { k: "sodo", ten: "hanmuc", chu: [
        "Giả sử bạn có 100 phần hạn mức. **Opus** tốn 20 phần một việc: làm được 5 việc.",
        "**Sonnet** tốn 10 phần: làm được 10 việc.",
        "**Haiku** tốn 5 phần: làm được 20 việc." ] },
      { k: "bang", dau: ["Model", "Hợp với"], hang: [
        ["**Fable**", "Việc khó và dài nhất, tốn nhất"],
        ["**Opus**", "Việc phức tạp, dự án lớn"],
        ["**Sonnet**", "Việc hằng ngày"],
        ["**Haiku**", "Việc nhỏ, số lượng nhiều"] ] },
      { k: "doc", t: "Ba con số trên là ví dụ cho dễ hình dung, không phải giá thật. Trên gói Pro và Max, model mặc định hiện là Opus 5.5, nhiều người cứ để vậy cho mọi việc. Nhật Anh làm các phần mẫu trong video bằng Sonnet 5.5 và thấy đủ. Đổi model ở ô cạnh nút gửi hoặc gõ `/model`, và chọn **ngay đầu phiên**. Tên và phiên bản model thay đổi khá nhanh, bạn cứ nhìn ô chọn trong ứng dụng cho chắc." },
      { k: "tieu", t: "Vì sao Nhật Anh dùng Opus mà không dùng Fable", san: false },
      { k: "doc", t: "Trên trang của mình, anh kể: tháng 4/2026 Anthropic giới thiệu Mythos, giỏi tới mức chỉ mở cho một nhóm tổ chức bảo mật. Ngày 9/6 có Fable 5, cùng model đó thêm lớp bảo vệ để ai cũng dùng được. Ba ngày sau, một lệnh kiểm soát xuất khẩu của Mỹ khiến cả hai phải tạm tắt gần ba tuần. Fable 5.1 ra ngày 1/9. Tới 22/9 thì Opus 5.5 ra mắt, theo Anthropic là ngang Fable 5.1 ở hầu hết công việc mà nhanh và rẻ hơn. Nên việc lớn anh cứ dùng Opus, còn Fable dành cho việc khó và dài nhất." } ] },

    { slide: "S58", de: "[[Mức suy nghĩ]]", khoi: [
      { k: "sodo", ten: "nghi", chu: [
        "**low:** việc nhỏ cần nhanh, như viết nháp, đổi tên file.",
        "**medium:** mức mặc định, đủ cho việc hằng ngày.",
        "**high:** việc cần kỹ, như dò một lỗi khó.",
        "**xhigh:** việc rất khó.",
        "**max:** chỉ cho việc cực khó để Claude tự làm lâu. Ở mức này nó dễ nghĩ quá đà." ] },
      { k: "go", ds: ["/effort", "/model"] },
      { k: "chot", t: "Kết quả chưa tốt: **tăng mức suy nghĩ trước**, rồi mới nghĩ tới đổi model." },
      { k: "doc", t: "Nghĩ kỹ hơn thì kết quả việc khó tốt hơn, đổi lại bạn chờ lâu hơn và tốn hạn mức hơn. Giữa chừng đổi mức suy nghĩ thì bộ nhớ đệm vẫn còn, nên thử cách này trước sẽ đỡ tốn hơn đổi model." } ] }
  ]
});

/* ===================== PHẦN 5. KẾT NỐI ===================== */
BAI.push({
  ma: "L14", phan: 5, ten: "Kết nối: connectors, API, MCP", ngan: "Connector, API, MCP", nhan: "Kết nối", phut: 8, video: "1:21:40",
  mota: "Ba cách để Claude dùng được lịch, email và công cụ khác, kể bằng chuyện quán ăn.",
  trang: [
    { slide: "S59", de: "API, MCP, connector: [[chuyện quán ăn]]", khoi: [
      { k: "doc", t: "Tới giờ Claude mới chỉ làm với file trong thư mục. Muốn có bản tin buổi sáng ở bài sau thì nó phải đọc được lịch, email, tin tức, tức là phải nối ra ngoài. Hình dung mỗi dịch vụ là một quầy trong quán ăn, Claude là khách, dữ liệu là món. Ba cách nối chỉ khác nhau hai chỗ: **ai viết phiếu gọi món**, và **ai thuê người phục vụ**." },
      { k: "sodo", ten: "tuyen", hang: [
        { nhan: "API", nut: ["Claude tự viết phiếu", "Quầy"], ghi: "Đọc tài liệu của dịch vụ, viết một script riêng", ve: true },
        { nhan: "MCP", nut: ["Claude nói cần gì", "Phục vụ bạn tự thuê", "Quầy"], ghi: "Công cụ làm sẵn, người phục vụ viết phiếu giúp", ve: true },
        { nhan: "Connector", nut: ["Claude nói cần gì", "Phục vụ Anthropic thuê", "Quầy"], ghi: "Đã được kiểm tra, bấm là dùng", ve: true, sang: true } ],
        chu: [
          "**API:** khách tự viết phiếu gọi món. Mỗi quầy một mẫu phiếu, sang quầy khác là viết phiếu khác.",
          "**MCP:** có người phục vụ viết phiếu giúp. Tự thuê thì chọn người tin được.",
          "**Connector:** người phục vụ do Anthropic thuê sẵn. Ví dụ Gmail, Google Calendar, Drive, Notion, Slack." ] },
      { k: "luu", nhan: "API key là thẻ thành viên", t: "Quầy cần biết ai gọi món để tính tiền. Thẻ cất trong file `.env`, không dán vào chat." },
      { k: "doc", t: "Dán key vào chat giống như đọc to số thẻ giữa quán đông: nó được gửi đi và nằm lại trong cuộc trò chuyện. Để trong `.env` thì script tự lấy ra dùng mỗi lần chạy, Claude viết script mà không cần nhìn thấy key. Nhiều dịch vụ miễn phí, ví dụ thời tiết, thì không cần thẻ." } ] },

    { slide: "S60", de: "Chọn [[cách kết nối nào]]", khoi: [
      { k: "bang", dau: ["Cách", "Trong quán ăn", "Bạn cần làm gì"], hang: [
        ["**Connector**", "Phục vụ Anthropic thuê sẵn và kiểm tra", "Bật ở nút + trong thẻ Code, đăng nhập, cho phép"],
        ["**API**", "Claude tự viết phiếu cho từng quầy", "Nhờ Claude viết. Cần key thì cất trong `.env`"],
        ["**MCP tự cài**", "Phục vụ bạn tự thuê", "Tự cài, chỉ chọn nguồn tin cậy"] ] },
      { k: "chot", t: "Ưu tiên **connector**. Dịch vụ nào không có thì bảo Claude dùng **API**. **MCP** để lúc cần." },
      { k: "tieu", t: "Hệ thống của Nhật Anh nối những gì" },
      { k: "y", cot: 2, ds: [
        "**Google Calendar:** bản tin sáng biết hôm nay có lịch gì.",
        "**Gmail:** lọc ra thư quan trọng cần xem.",
        "**Telegram:** nhắc việc tới điện thoại.",
        "**GitHub:** lưu mọi thay đổi để quay lại được." ] },
      { k: "doc", t: "Connector dễ nối, chỉ vài lần bấm, nhưng có dịch vụ chỉ cho làm một số việc. Cứ thử trước, thiếu gì hãy tính tới API hay MCP. Và chỉ kết nối khi có việc cụ thể cần tới, đừng nối cho đủ bộ." } ] },

    { slide: "S61", de: "Làm thử: [[bài 14]]", khoi: [ { k: "bt", ds: ["BT14.1", "BT14.2"] } ] }
  ]
});

BAI.push({
  ma: "L15", phan: 5, ten: "Việc 2: bản tin buổi sáng, tự chạy mỗi sáng", ngan: "Việc 2: bản tin sáng", nhan: "Việc 2", phut: 15, video: "1:25:27",
  mota: "Claude phỏng vấn bạn, soạn một trang bản tin, rồi tự làm lại mỗi sáng ngày làm việc.",
  trang: [
    { slide: "S62", de: "Bản tin buổi sáng [[ghép từ ba thứ]]", khoi: [
      { k: "sodo", ten: "ghep", manh: [
        { ten: "Phỏng vấn", t: "Biết bạn cần đọc gì" },
        { ten: "Connector", t: "Đọc lịch và email" },
        { ten: "Lịch chạy", t: "Tự làm lúc 8:00" } ], ra: "Bản tin buổi sáng", chu: [
        "Claude phỏng vấn để biết bạn cần gì, vì mỗi người quan tâm một thứ.",
        "Connector đọc lịch và email.",
        "Một lịch chạy để bản tin tự có, không cần bấm gì.",
        "Ra một trang đọc trong 5 phút, đúng những gì bạn chọn." ] },
      { k: "doc", t: "Yêu cầu của bạn được ghi vào file `yeu-cau.md`. Lần nào chạy Claude cũng đọc lại file này, nên muốn đổi gì thì chỉ cần sửa file, hoặc nói với Claude để nó sửa giúp." },
      { k: "tieu", t: "Bước 1: kết nối lịch và email", san: false },
      { k: "y", san: false, so: true, ds: [
        "Bấm nút **+** cạnh ô chat, chọn **Connectors**, nối Google Calendar và Gmail.",
        "Trình duyệt mở ra, đăng nhập tài khoản Google rồi bấm cho phép.",
        "Hỏi thử: “Hôm nay mình có mấy email chưa đọc?”" ] } ] },

    { slide: "S63", de: "[[Phỏng vấn]], xem bản đầu, góp ý", khoi: [
      { k: "sodo", ten: "bantin", chu: [
        "Claude hỏi từng câu, bạn trả lời bằng giọng nói cho nhanh.",
        "Nó ghi yêu cầu, rồi làm bản tin đầu tiên.",
        "Bản đầu thường còn chung chung. Góp ý: đưa phần nào lên đầu, chi tiết hơn, sát việc của mình hơn.",
        "Bản sau nói luôn vì sao mỗi tin liên quan tới bạn." ] },
      { k: "doc", t: "Lịch và email lấy qua connector. Tin tức, thời tiết, giá cả thì Claude tự tìm trên web. Phần email hoạt động như một bộ lọc: chỉ đưa lên thư cần bạn xem hoặc trả lời, không tự trả lời thay." },
      { k: "lenh", ma: "P18", san: false },
      { k: "doc", t: "Trong video, Nhật Anh chọn lịch họp, email cần trả lời, tin AI, tiền số, bất động sản, vài mã cổ phiếu và thời tiết Hà Nội. Bản đầu tạm được. Anh xin đưa tin AI lên trên, viết kỹ hơn, gắn với công ty của mình, và trình bày đẹp hơn. Bản sau có thêm dòng giải thích tin này liên quan gì tới công việc của anh." },
      { k: "doc", t: "Muốn đổi thì cứ nói, ví dụ “cuối tuần bỏ phần email”, và nhờ Claude cập nhật luôn `yeu-cau.md` để những lần sau đúng như vậy." } ] },

    { slide: "S64", de: "[[Hẹn giờ]] cho nó tự chạy", khoi: [
      { k: "sodo", ten: "tuan", chu: [
        "Hẹn 8:00, thứ Hai đến thứ Sáu.",
        "Tới giờ, Claude mở một phiên, đọc nguồn bạn chọn, viết bản tin.",
        "Hôm nào máy ngủ thì lần 8:00 bị lỡ.",
        "Máy thức dậy thì chạy bù một lần." ] },
      { k: "y", so: true, ds: [
        "Mở **Routines > New routine > Local**.",
        "Chọn **Weekdays**, 8:00, dán P28, chọn thư mục.",
        "Bấm **Run now** chạy thử. Được hỏi quyền thì chọn **Always allow**." ] },
      { k: "luu", nhan: "Lịch chạy Local", t: "Ứng dụng phải mở, máy phải thức. Có thể trễ vài phút so với giờ hẹn." },
      { k: "lenh", ma: "P28", san: false },
      { k: "doc", t: "Không muốn bấm thì nói một câu, Claude tự tạo lịch:" },
      { k: "lenh", ma: "P19", san: false },
      { k: "doc", t: "Không thấy Routines thì cập nhật ứng dụng, tính năng này cần Claude Desktop 1.1.5368 trở lên. Lịch chạy bị treo thường do đang chờ bạn trả lời câu xin quyền: mở phiên đó ở thanh bên rồi trả lời. Còn loại lịch chạy trên cloud thì máy tắt vẫn chạy, nhưng không thấy file trên máy bạn. Với bản tin sáng, Local là đủ." },
      { k: "doc", t: "Video và trang web của Nhật Anh làm hơi khác nhau: trong video, bản tin gửi vào email mỗi ngày. Trên web thì lưu thành trang HTML trong thư mục, chạy thứ Hai đến thứ Sáu. Khóa này theo cách trên web." } ] },

    { slide: "S65", de: "Làm thử: [[bản tin của mình]]", khoi: [ { k: "bt", ds: ["BT15.1"] }, { k: "bt", ds: ["BT15.1N"], san: false } ] }
  ]
});

/* ===================== PHẦN 6. XÂY VÀ GO LIVE ===================== */
BAI.push({
  ma: "L16", phan: 6, ten: "Việc 3: Claude phỏng vấn bạn", ngan: "Việc 3: phỏng vấn", nhan: "Việc 3", phut: 16, video: "1:36:54",
  mota: "Mở đầu cho trang web của bạn: Claude hỏi từng câu, ghi thành hồ sơ, rồi dựng trang từ hồ sơ đó.",
  trang: [
    { slide: "S66", de: "[[Ba chặng]] để có một trang web", khoi: [
      { k: "sodo", ten: "chang", ds: [
        { ten: "Phỏng vấn", t: "Claude hỏi, ghi vào `ho-so.md`" },
        { ten: "Dựng và sửa", t: "Ra một trang, sửa từng chút" },
        { ten: "Go live", t: "Đưa lên mạng, nhận đường link" } ] },
      { k: "y", ds: [
        "Claude hỏi **từng câu một** và ghi ngay vào `ho-so.md`.",
        "Dừng giữa chừng không mất gì, hôm sau hỏi tiếp.",
        "Trả lời càng cụ thể thì trang càng tốt." ] },
      { k: "doc", t: "Ba chặng nằm ở ba bài 16, 17, 18. Cuối bài 18 bạn có một trang web thật, gửi link cho ai cũng mở được, kể cả trên điện thoại." } ] },

    { slide: "S67", de: "Claude [[phỏng vấn]] thế nào", khoi: [
      { k: "sodo", ten: "hoso", chu: [
        "Nghề gì, chức danh gì, làm bao lâu.",
        "Kết quả nào tự hào, có số càng tốt.",
        "Trang này cho ai xem.",
        "Họ xem xong thì nên làm gì." ] },
      { k: "doc", t: "Khánh Vy là nhân vật hư cấu trong khóa của Nhật Anh, trưởng nhóm marketing ở Đồi Mây. Để ý các câu trả lời đều có số: hộp quà Trăng Vàng bán được 169 triệu, doanh thu tháng 9 tăng 42%, báo cáo tuần từ 3 tiếng còn 20 phút. Trang của cô dành cho nhà tuyển dụng và đối tác, xem xong thì gửi email." },
      { k: "lenh", ma: "P21", san: false },
      { k: "doc", t: "Muốn được hỏi kỹ hơn, Nhật Anh có chia sẻ sẵn skill `phong-van-website` ở [bài 16 trên trang của anh](https://nhatanh.ai/claude-zero/#/L16): hỏi theo thứ tự, ghi hồ sơ, rà lại trước khi dựng trang. Tải về rồi nhờ Claude giải nén vào thư mục `.claude/skills` giúp, vì thư mục này bị ẩn, tự tìm hơi khó." } ] },

    { slide: "S68", de: "Làm thử: [[trang web cá nhân]]", khoi: [ { k: "bt", ds: ["BT16.1"] } ] }
  ]
});

BAI.push({
  ma: "L17", phan: 6, ten: "Dựng và sửa website", ngan: "Dựng và sửa", nhan: "Việc 3", phut: 4, video: "1:41:23",
  mota: "Xem kế hoạch trước khi làm, đưa mẫu mình thích, rồi sửa từng chút bằng giọng nói.",
  trang: [
    { slide: "S69", de: "Lập kế hoạch trước, [[đưa mẫu]] mình thích", khoi: [
      { k: "sodo", ten: "chang", ds: [
        { ten: "Chọn chế độ Plan", t: "Ở ô cạnh nút gửi. Claude chỉ đọc, chưa động vào file" },
        { ten: "Đọc kế hoạch", t: "Đúng ý chưa, có bước nào thừa hay thiếu" },
        { ten: "Sửa, rồi duyệt", t: "Duyệt xong Claude mới làm" } ] },
      { k: "chot", t: "Sửa một dòng kế hoạch **rẻ hơn** sửa cả kết quả sai." },
      { k: "luu", nhan: "Dạy Claude thế nào là đẹp", t: "Đưa link hoặc ảnh chụp một trang mình thích." },
      { k: "doc", t: "Trang web có nhiều phần và nhiều lựa chọn về bố cục, nội dung, màu, nên đáng để xem kế hoạch trước. Còn chuyện đẹp hay xấu thì mỗi người một ý, tả bằng lời rất khó. Đưa một hình mẫu, Claude nhìn là hiểu bạn thích gì." } ] },

    { slide: "S70", de: "Sửa từng chút bằng [[giọng nói]]", khoi: [
      { k: "sodo", ten: "suatrang", chu: [
        "Bản đầu: đúng nội dung, còn trống trải.",
        "Đưa ảnh mẫu một trang mình thích.",
        "“Giữ ý tưởng, nhưng bớt trẻ con.”",
        "Tăng mức suy nghĩ, rồi thêm hình minh họa." ] },
      { k: "doc", t: "Đây là vòng góp ý trong video của Nhật Anh. Anh đưa ảnh mẫu, bảo giữ ý tưởng nhưng làm chững chạc hơn, rồi tăng mức suy nghĩ. Bản sau khá hơn thấy rõ. Sau đó anh thêm bánh trung thu và mặt trăng cho hợp chuyện của Khánh Vy." },
      { k: "doc", t: "Cách sửa: mở trang trên khổ điện thoại, nhìn, nói điều cần đổi, xem lại rồi nói tiếp. Đây chính là kỹ năng thử và cải thiện nhanh ở [bài 1](#/L01/6)." },
      { k: "chot", t: "Mỗi lần **một thay đổi**, xem lại rồi nói tiếp." },
      { k: "bt", ds: ["BT17.1"], san: false } ] }
  ]
});

BAI.push({
  ma: "L18", phan: 6, ten: "GitHub và go live", ngan: "GitHub, go live", nhan: "Việc 3", phut: 10, video: "1:49:54",
  mota: "Git lưu lại từng mốc, GitHub cho trang web một địa chỉ. Bạn không phải gõ lệnh nào.",
  trang: [
    { slide: "S71", de: "Git và GitHub, [[nói nhanh]]", khoi: [
      { k: "sodo", ten: "moc", chu: [
        "Thư mục nào cũng từng có mấy file “final” kiểu này.",
        "**Git** lưu từng mốc, mỗi mốc một ghi chú. Muốn về bản nào cũng được.",
        "**GitHub** cất dự án trên mạng.",
        "GitHub Pages cho trang web một địa chỉ, ai có link cũng mở được." ] },
      { k: "y", ds: [
        "Không cần gõ lệnh git. Claude gõ và hỏi trước mỗi bước. Bạn chỉ cần tài khoản và **tự đăng nhập**.",
        "Kho này công khai, ai cũng đọc được mọi file. Rà thông tin riêng tư trước, **không đưa** `ho-so.md` lên." ] },
      { k: "tieu", t: "Bốn chữ sẽ gặp", san: false },
      { k: "bang", san: false, dau: ["Chữ", "Nghĩa là"], hang: [
        ["Commit", "Một mốc lưu, kèm ghi chú ngắn"],
        ["Repository (repo, kho)", "Cả thư mục dự án, kèm mọi mốc đã lưu"],
        ["Push", "Đẩy các mốc mới từ máy lên GitHub"],
        ["Deploy", "Đưa lên mạng để người khác mở được, còn gọi là go live"] ] },
      { k: "doc", t: "Muốn quay lại thì nói bằng lời thường, ví dụ “quay lại bản trước khi đổi màu”. Sửa trang xong, nhờ Claude lưu mốc mới rồi đẩy lên, khoảng một phút sau trang trên mạng tự cập nhật." },
      { k: "doc", t: "File `ho-so.md` ghi lại nguyên câu trả lời phỏng vấn của bạn, kể cả những điều bạn đã quyết bỏ khỏi trang. Vì vậy nó chỉ nên nằm trên máy." } ] },

    { slide: "S72", de: "Làm thử: tạo tài khoản và [[go live]]", khoi: [
      { k: "bt", ds: ["BT18.1"] },
      { k: "tieu", t: "Vài điều nên biết khi tạo tài khoản", san: false },
      { k: "y", san: false, ds: [
        "Tên tài khoản dài tối đa 39 ký tự và sẽ nằm trong địa chỉ trang web, nên chọn tên ngắn.",
        "Quên tên thì đăng nhập github.com, bấm ảnh đại diện góc trên bên phải, tên hiện ngay trong menu.",
        "GitHub có thể nhắc bật xác minh hai bước (2FA). Nên bật, vì trang web của bạn nằm trong tài khoản này.",
        "Lần đầu hơi lâu vì Claude phải cài git và GitHub CLI. Những lần sau chỉ vài giây." ] } ] }
  ]
});

/* ===================== PHẦN 7. GHÉP LẠI ===================== */
BAI.push({
  ma: "L19", phan: 7, ten: "Khi mọi thứ ghép lại: hệ điều hành AI và bộ não thứ hai", ngan: "Hệ điều hành AI", nhan: "Ghép lại", phut: 13, video: "1:53:17",
  mota: "Năm mảnh đã học ghép thành một hệ thống, cách tự dựng bộ não thứ hai và Zalo bot ở nhà, rồi ý tưởng dùng AI cho từng phòng.",
  trang: [
    { slide: "S73", de: "[[Hệ điều hành AI]]", khoi: [
      { k: "sodo", ten: "ghep", manh: [
        { ten: "Dữ liệu", t: "File trong thư mục", bai: "Bài 4" },
        { ten: "Trí nhớ", t: "CLAUDE.md, ghi nhớ", bai: "Bài 10" },
        { ten: "Kỹ năng", t: "Skill", bai: "Bài 7" },
        { ten: "Kết nối", t: "Lịch, email, dịch vụ", bai: "Bài 14" },
        { ten: "Lịch chạy", t: "Tự làm đúng giờ", bai: "Bài 15" } ], ra: "Hệ điều hành AI của bạn" },
      { k: "chot", t: "Mình cầm lái, Claude làm. Bắt đầu với **một việc**, chạy ổn rồi mới thêm." },
      { k: "doc", t: "Mỗi mảnh riêng lẻ đã có ích. Ghép lại thì Claude có tài liệu của bạn, nhớ cách bạn làm, biết quy trình của bạn, dùng được công cụ ngoài, và tự làm đúng giờ." },
      { k: "tieu", t: "Hệ thống của Nhật Anh", san: false },
      { k: "y", san: false, ds: [
        "**Nhắc việc qua Telegram:** nhắn một câu, tới giờ điện thoại báo.",
        "**Bản tin sáng:** lịch và việc cần làm trong ngày.",
        "**Trí nhớ:** mỗi đêm Claude ghi lại chuyện đã bàn, sáng hôm sau đọc lại.",
        "**Bảng điều khiển:** xem mọi thứ ở một chỗ." ] },
      { k: "doc", t: "Thầy Đoàn Anh Tuấn có sẵn bộ khung để mình tự dựng một hệ thống như vậy, bắt đầu từ dữ liệu và trí nhớ. Các phần dưới đây theo thầy." } ] },

    { slide: "S74", kieu: "tt", de: "[[Bộ não thứ hai]] là gì", hinh: { ma: "S74", alt: "Bạn nhân viên, một chiếc máy tính có thư mục hình bộ não ở giữa, và robot AI ở bên kia" }, khoi: [
      { k: "sodo", ten: "banao" },
      { k: "tieu", t: "Bên trong có gì", san: false },
      { k: "bang", dau: ["Thành phần", "Là gì", "Ai lo"], hang: [
        ["`raw/`", "Tủ sách, chứa tài liệu gốc", "Mình bỏ vào"],
        ["`wiki/`", "Phần đã đọc, đã sắp xếp, các trang nối với nhau", "Claude viết, mình kiểm"],
        ["`CLAUDE.md`", "Nội quy", "Claude đọc đầu mỗi phiên"],
        ["`index.md`, `log.md`", "Mục lục và nhật ký", "Claude ghi"] ] } ] },

    { slide: "S75", kieu: "tt", de: "[[Tự dựng]] bộ não ở nhà", hinh: { ma: "S75", alt: "Bạn nhân viên và robot AI cùng xếp các tập tài liệu lên kệ, cạnh đó là hộp đồ nghề" }, khoi: [
      { k: "y", so: true, ds: [
        "Giải nén bộ não mẫu vào một thư mục riêng, đặt tên mình thích.",
        "Mở ứng dụng Claude, thẻ Code, chọn thư mục đó.",
        "Gõ “Chào em, mình bắt đầu nhé”. Claude phỏng vấn 15 đến 20 câu để hiểu mình. Mệt thì nói “tạm dừng”, hôm sau làm tiếp.",
        "Bỏ 3 đến 5 tài liệu hay dùng vào `raw/`, rồi nói “Ingest đi”.",
        "Hỏi thử một câu về tài liệu vừa nạp, mở bản gốc ra đối chiếu.",
        "Muốn nhìn các trang nối với nhau thì bảo Claude cài Obsidian." ] },
      { k: "luu", nhan: "Tải bộ não mẫu", t: "Mở [thư mục Google Drive của lớp](https://drive.google.com/drive/folders/1novZY9Y9WtnT9USokV5yvUR3whrpX-4R), tải file `Bo_nao_thu_2.zip`." },
      { k: "doc", t: "“Ingest đi” nghĩa là bảo Claude đọc tài liệu mới trong `raw/` rồi sắp xếp vào `wiki/`. Chỉ bỏ file vào mà không nói câu này thì nó chưa đọc." },
      { k: "bt", ds: ["BT19.1"], san: false } ] },

    { slide: "S76", kieu: "tt", de: "[[Dùng và nuôi]] mỗi ngày", hinh: { ma: "S76", alt: "Robot AI tưới nước cho một cái cây có tán hình bộ não, mọc lên từ tập hồ sơ" }, khoi: [
      { k: "sodo", ten: "chang", vongLai: true, ds: [
        { ten: "Nạp tri thức", t: "Bỏ vào `raw/`, nói “Ingest đi”" },
        { ten: "Giao việc", t: "Dùng bốn câu thần chú" },
        { ten: "Kiểm kết quả", t: "So với điều mình muốn" },
        { ten: "Viết thành quy tắc", t: "Khi lỗi lặp lại" },
        { ten: "Nạp quy tắc", t: "Lần sau tự làm đúng" } ] },
      { k: "doi",
        trai: { nhan: "Nên nạp", ten: "Thứ của riêng mình", ds: ["Tài liệu nội bộ, kiến thức sản phẩm", "Thông tin riêng của mình và công ty", "Ghi âm cuộc họp, buổi đào tạo"], nhanManh: true },
        phai: { nhan: "Không nạp", ten: "Thứ thừa hoặc chưa chắc", ds: ["Kiến thức chung ai cũng có", "Nguồn chưa kiểm chứng"], xau: true } },
      { k: "luu", nhan: "Đổi tên, sửa file đã nạp", t: "Báo Claude một câu để không bị trùng trang." } ] },

    { slide: "S77", kieu: "tt", de: "[[Zalo bot]] làm được gì", hinh: { ma: "S77", alt: "Robot AI đeo tai nghe đứng cạnh chiếc điện thoại đang có tin nhắn qua lại" }, khoi: [
      { k: "doi",
        trai: { nhan: "Vai 1", ten: "Bot chăm khách", ds: ["Kiên nhẫn", "Trả lời cả ngày"] },
        phai: { nhan: "Vai 2", ten: "Bot chăm việc", ds: ["Sáng nhắn lịch", "Nhắc việc đã hẹn, tóm tắt báo cáo"] } },
      { k: "bang", dau: ["Mức", "Làm được gì"], hang: [
        ["**Bản cơ bản**", "Trả lời theo từ khóa soạn sẵn, dễ cài. Lớp mình dùng bản này."],
        ["**Bản đầy đủ**", "Đọc bộ não thứ hai để trả lời, làm được cả hai vai. Của thầy Tuấn."] ] },
      { k: "luu", nhan: "Rủi ro cần biết", t: "Bot dùng thư viện không chính thức của Zalo, **tài khoản có thể bị khóa**. Nên dùng số Zalo phụ. Máy tắt thì bot không chạy." } ] },

    { slide: "S78", kieu: "tt", de: "[[Tự cài]] Zalo bot cơ bản", hinh: { ma: "S78", alt: "Bạn nhân viên cầm điện thoại, robot AI trong màn hình máy tính giơ ngón tay cái" }, khoi: [
      { k: "y", so: true, ds: [
        "Tải `Zalo-Bot-Co-Ban.zip`, giải nén vào một thư mục riêng.",
        "Mở thư mục đó trong thẻ Code, dán lời nhắn có sẵn trong `HUONG-DAN.md`. Claude cài và hỏi những câu khách hay hỏi.",
        "Mở `chay-bot.cmd`, dùng điện thoại quét mã QR.",
        "Nhờ người quen nhắn thử. Bot đang chạy thử, chỉ hiện câu định trả lời, chưa gửi.",
        "Ổn rồi mới cho trả lời thật với 1 đến 2 người quen. Câu nào chưa đúng thì bảo Claude sửa." ] },
      { k: "luu", nhan: "Tải file cài", t: "Mở [thư mục Google Drive của lớp](https://drive.google.com/drive/folders/1novZY9Y9WtnT9USokV5yvUR3whrpX-4R), tải file `Zalo-Bot-Co-Ban.zip`." },
      { k: "bt", ds: ["BT19.2"], san: false } ] },

    { slide: "S80", de: "Ý tưởng: bắt đầu từ [[việc đơn giản nhất]]", khoi: [
      { k: "chot", t: "Phòng nào cũng dùng được: một **trợ lý việc hằng ngày**, tự báo việc cần làm, deadline và cuộc họp." },
      { k: "bang", dau: ["Phòng", "AI làm được gì"], hang: [
        ["**Sale, Marketing**", "Bot đã huấn luyện trực Zalo, Facebook, fanpage: chăm sóc khách, hỗ trợ sale chốt đơn. Gom báo cáo hằng tuần."],
        ["**Kế toán**", "Tự động lấy hóa đơn, hỗ trợ thống kê, báo cáo, đối chiếu số liệu giữa hai nguồn."],
        ["**Nhân sự**", "Xây dựng biểu mẫu, quy trình, soạn bài truyền thông, hỏi đáp quy định nội bộ."] ] },
      { k: "doc", t: "Trợ lý việc hằng ngày làm giống bản tin buổi sáng ở [bài 15](#/L15)." } ] },

    { slide: "S81", de: "Ý tưởng: phòng kỹ thuật và [[ban giám đốc]]", khoi: [
      { k: "bang", dau: ["Phòng", "AI làm được gì"], hang: [
        ["**Nghiên cứu, Chất lượng**", "Tìm, tổng hợp, tóm tắt thông tin. Tạo phiếu kiểm nghiệm từ kết quả thí nghiệm, soạn tiêu chuẩn, tài liệu kỹ thuật. Trình bày số liệu trực quan."],
        ["**Sản xuất**", "Kho dữ liệu về quy trình, cần là hỏi được. Tự động lên lịch, theo dõi checklist công việc."],
        ["**Kế hoạch**", "Hỗ trợ lập kế hoạch, tổng hợp thông tin, cảnh báo việc sắp trễ."],
        ["**Ban giám đốc**", "Trợ lý AI nhắc lịch trình, cuộc hẹn, gọn báo cáo các phòng thành một trang, gom số liệu để đánh giá hiệu suất, cảnh báo vấn đề, lỗ hổng."] ] },
      { k: "chot", t: "AI gom số liệu và cảnh báo, **người quyết định**. Chọn một việc nhỏ, chạy tốt rồi mới làm việc tiếp theo." } ] }
  ]
});

/* ====================================================================
   LỜI NHẮN ĐỂ CHÉP
   Chỗ nằm trong [ngoặc vuông] là chỗ người học tự điền.
   ==================================================================== */
window.LOI_NHAN = {
  "BT1.1": { bai: "L01", ten: "Việc nào AI đang làm tốt trong ngành mình", t: `Mình làm [công việc của bạn] trong ngành [ngành của bạn]. Hiện giờ AI giúp được nhiều nhất ở những việc nào trong ngành này? Kể 5 ví dụ cụ thể, mỗi ví dụ nói rõ AI làm phần nào và người vẫn phải làm phần nào.` },
  "BT2.1": { bai: "L02", ten: "Agent là gì, kể bằng nghề của mình", t: `Giải thích cho mình "AI agent" là gì bằng một ví dụ trong ngành [ngành của bạn]. Nói bằng lời thường, tránh từ kỹ thuật. Cuối cùng so sánh ngắn: cùng việc đó, một chatbot sẽ làm khác thế nào.` },
  "P03": { bai: "L03", ten: "Nhờ Claude dạy một khái niệm", t: `Mình chưa hiểu [khái niệm]. Giải thích cho mình như nói với người ngoài ngành, dưới 150 chữ, kèm một ví dụ trong nghề [nghề của bạn]. Sau đó hỏi mình 3 câu, từng câu một, để kiểm tra mình hiểu chưa. Câu nào mình trả lời sai thì giải thích lại bằng cách khác.` },
  "P04": { bai: "L03", ten: "Nhờ Claude gỡ lỗi", t: `Mình vừa gặp lỗi này: [dán dòng lỗi hoặc ảnh chụp màn hình]. Lúc đó mình đang [việc đang làm]. Nói cho mình bằng tiếng Việt dễ hiểu: lỗi này là gì, vì sao xảy ra, có nghiêm trọng không. Đề xuất cách sửa rồi chờ mình đồng ý mới làm.` },
  "P01": { bai: "L03", ten: "Tóm tắt 3 biên bản họp", t: `Đọc 3 biên bản họp trong thư mục tai-lieu rồi viết một bản tóm tắt chung, lưu thành file tom-tat-hop.md trong thư mục đang mở.

Chia thành bốn mục: Đã quyết, Việc cần làm, Đã xong, Còn bỏ ngỏ.

- Mỗi việc cần làm ghi mã người phụ trách và hạn chót. Hạn nào đã dời thì lấy hạn mới, ghi hạn cũ trong ngoặc.
- Chỉ dùng thông tin có trong biên bản. Chỗ nào không rõ thì ghi "chưa rõ", đừng đoán.
- Không sửa 3 file gốc.

Viết xong, đối chiếu lại từng hạn chót với biên bản một lần nữa rồi mới báo mình.` },
  "BT3.2": { bai: "L03", ten: "Context window là gì", t: `Giải thích "context window" cho mình bằng ví dụ trong ngành [ngành của bạn]. Sau đó hỏi mình 3 câu, từng câu một, để xem mình hiểu chưa. Mình trả lời sai thì giải thích lại.` },
  "P02": { bai: "L03", ten: "Phỏng vấn để tìm 5 việc nên giao", t: `Bạn đóng vai người tư vấn giúp mình tìm việc nên giao cho Claude.

Phỏng vấn mình về công việc hằng tuần, hỏi từng câu một, tối đa 10 câu. Mình trả lời chung chung thì hỏi thêm cho ra ví dụ và số giờ.

Hỏi xong, đề xuất 5 việc, xếp theo số giờ tiết kiệm được mỗi tuần. Ưu tiên việc lặp lại đều, có quy tắc rõ, làm trên máy tính. Mỗi việc ghi: Claude làm gì, mình vẫn phải làm gì, đỡ được khoảng bao lâu, dễ hay khó.

Lưu danh sách vào file viec-tu-dong.md.` },

  "BT5.1": { bai: "L05", ten: "Rà thông tin không nên gửi ra ngoài", t: `Đọc file [tên file] và tìm giúp mình những thông tin không nên để lọt ra ngoài công ty. Liệt kê từng chỗ, nói vì sao, và gợi ý thay bằng gì. Khoan sửa file, để mình quyết.` },

  "P10": { bai: "L06", ten: "Khung giao việc năm phần", t: `BỐI CẢNH: Mình là [vai trò]. Việc này để [dùng vào đâu, cho ai].
MỤC TIÊU: Làm cho mình [kết quả cần có, dạng file nào].
RÀNG BUỘC: Chỉ dùng [nguồn nào]. Giữ nguyên [điều phải giữ]. Không [điều cần tránh].
VÍ DỤ: Mình muốn giống như [một mẫu ngắn, hoặc tên file mẫu].
THẾ NÀO LÀ XONG: Đạt khi [độ dài, số lượng, điều phải có]. Tự kiểm theo dòng này trước khi đưa mình.` },
  "P09": { bai: "L06", ten: "Giao sơ sài (để so sánh)", t: `Tóm tắt giúp mình mấy biên bản họp trong này.` },
  "P25": { bai: "L06", ten: "Giao đủ năm phần", t: `BỐI CẢNH: Mình là trưởng nhóm. Sếp vắng cả 3 buổi họp về lô TX-01 và cần nắm nhanh tình hình. Biên bản nằm trong thư mục tai-lieu.
MỤC TIÊU: Một bản tóm tắt dài không quá một trang để mình gửi sếp, lưu thành tom-tat-gui-sep.md.
RÀNG BUỘC: Chỉ dùng thông tin trong 3 biên bản. Gọi người theo mã, như trong biên bản. Không sửa file gốc.
VÍ DỤ: Mỗi việc viết một dòng kiểu này: "QC01: kiểm tra thành phẩm, hạn 22/12".
THẾ NÀO LÀ XONG: Có đúng ba phần là Đã quyết, Việc cần làm, Còn bỏ ngỏ. Việc nào cũng có người phụ trách và hạn chót mới nhất. Sếp đọc trong 2 phút là hiểu.` },
  "TT6.2": { bai: "L06", ten: "Lời dặn cuối mỗi lần giao", t: `Bạn cứ làm tới khi xong. Chỗ nào cần mình cho phép, hoặc bạn không chắc, thì dừng lại hỏi. Cách này không được thì thử cách khác, xong báo mình bạn đã đổi gì.` },
  "BT6.2": { bai: "L06", ten: "Hỏi lời giao còn thiếu gì", t: `Đây là lời giao việc mình định dùng:

[dán lời giao của bạn]

Khoan làm. Lời giao này còn thiếu gì khiến bạn phải đoán? Hỏi mình tối đa 3 câu, rồi viết lại lời giao cho đủ.` },

  "BT7.1": { bai: "L07", ten: "Việc nào nên thành skill trước", t: `Công việc hằng tuần của mình gồm: [kể vài việc bạn hay làm]. Việc nào nên lưu thành skill trước? Chọn 3 việc, xếp thứ tự, nói vì sao, và mỗi việc cần mình đưa thêm mẫu hay tài liệu gì.` },

  "BT8.1": { bai: "L08", ten: "Làm bài thuyết trình từ một file", t: `Đọc file [tên file] rồi làm thành một bài thuyết trình PowerPoint ngắn, 6 đến 8 trang, cho [người nghe].

- Mỗi trang một ý, chữ ngắn, tiêu đề nói luôn ý chính.
- Giữ đúng mọi con số trong file. Không thêm thông tin ngoài file.
- Lời giảng để ở phần ghi chú của từng trang.
- Trong file có chỗ nào chưa khớp hoặc chưa rõ thì ghi ra cho mình quyết, đừng tự sửa.

Làm xong, tự xem lại từng trang: chữ có tràn không, có đè lên hình không. Sửa rồi mới báo mình, kèm danh sách chỗ bạn chưa chắc.` },
  "BT8.2": { bai: "L08", ten: "Nghiệm thu bản đầu", t: `Trước khi mình dùng bài này, cho mình biết: bạn đã đổi hoặc bỏ gì so với file gốc, chỗ nào bạn tự đặt ra, con số nào bạn chưa chắc. Ghi rõ nằm ở trang mấy.` },
  "BT8.3": { bai: "L08", ten: "Lưu cách làm thành skill", t: `Mình ưng cách làm bài thuyết trình vừa rồi. Lưu lại thành một skill để lần sau dùng cho file khác.

Skill cần ghi: các bước đã làm, bố cục và kiểu trình bày, những điều mình đã góp ý, cách tự kiểm từng trang, và việc phải báo lại chỗ chưa khớp trong file gốc.

Không ghi nội dung riêng của file này vào skill. Đặt tên ngắn, không dấu, nối bằng gạch ngang. Cho mình xem trước khi lưu, rồi chỉ mình cách gọi.` },

  "P26": { bai: "L09", ten: "Biên bản họp thành bộ slide có link", t: `Đọc tai-lieu/bien-ban-hop-2026-11-09.docx rồi làm thành một bộ slide artifact khoảng 5 trang để trình bày trong cuộc họp.

Trang đầu nêu kết luận chính. Trang cuối liệt kê việc cần làm, mỗi việc có người phụ trách và hạn chót. Chỉ dùng thông tin trong biên bản. Để ở chế độ riêng tư, chưa chia sẻ cho ai.

Xong thì gửi mình đường link.` },

  "P15": { bai: "L10", ten: "Nhờ Claude viết CLAUDE.md", t: `Giúp mình viết file CLAUDE.md cho thư mục này.

Trước hết hỏi mình từng câu một, tối đa 6 câu, về: mình làm việc gì, muốn bạn xưng hô và viết thế nào, số và ngày viết kiểu nào, thư mục nào để làm gì, và điều gì bạn không được làm.

Hỏi xong, viết một bản ngắn dưới 30 dòng. Cho mình xem trước, mình đồng ý mới lưu.` },
  "P16": { bai: "L10", ten: "Ba quy tắc để thêm vào sổ", t: `Thêm ba quy tắc này vào CLAUDE.md:
- Luôn trả lời bằng tiếng Việt, câu ngắn, nói kết luận trước.
- Ngày viết kiểu 09/11/2026, số viết kiểu 1.240.
- Không xóa file. Cần bỏ thì chuyển vào thư mục thung-rac rồi báo mình.` },
  "VD10.3": { bai: "L10", ten: "Hỏi thử sau khi gõ /clear", t: `Bạn đang theo những quy tắc nào khi làm việc với mình trong thư mục này?` },
  "P17": { bai: "L10", ten: "Nhờ Claude ghi nhớ một điều", t: `Nhớ giúp mình: bản tóm tắt nào gửi sếp cũng mở đầu bằng một câu kết luận.` },
  "P27": { bai: "L10", ten: "Dặn Claude giữ sổ ngắn", t: `Thêm vào CLAUDE.md quy tắc này: mỗi lần ghi thêm vào file, kiểm tra xem file dài bao nhiêu dòng. Quá 50 dòng thì đề xuất cho mình những dòng nên gộp hoặc bỏ. Mình đồng ý rồi mới sửa.` },

  "BT14.1": { bai: "L14", ten: "API và MCP khác nhau thế nào", t: `So sánh API với MCP giúp mình, dùng chuyện gọi món ở quán ăn: ai là khách, ai viết phiếu gọi món, ai mang món ra.` },
  "BT14.2": { bai: "L14", ten: "Hỏi lịch tuần này", t: `Tuần này mình có lịch gì? Xếp theo ngày, mỗi cuộc một dòng gồm giờ và tên. Ngày nào kín nhất thì báo mình.` },

  "P18": { bai: "L15", ten: "Phỏng vấn để làm bản tin buổi sáng", t: `Làm giúp mình một bản tin buổi sáng, đọc hết trong khoảng 5 phút.

Trước hết phỏng vấn mình, hỏi từng câu một, tối đa 6 câu: mình cần biết gì mỗi sáng, chủ đề nào, nguồn nào, thư nào là quan trọng, chuyện gì phải báo ngay lên đầu.

Ghi câu trả lời vào file yeu-cau.md trong thư mục ban-tin. Sau đó làm luôn bản tin hôm nay:
- Một trang HTML, đặt tên ban-tin-NĂM-THÁNG-NGÀY.html, xem tốt trên điện thoại.
- Mỗi tin có đường link nguồn và một câu nói vì sao liên quan tới mình.
- Lịch và email thì chỉ đọc, không gửi, không sửa, không trả lời thay. Chưa kết nối thì bỏ qua phần đó và báo mình.

Làm xong mở cho mình xem.` },
  "P28": { bai: "L15", ten: "Lời nhắn cho lịch chạy", t: `Đọc ban-tin/yeu-cau.md rồi làm bản tin cho hôm nay đúng theo yêu cầu trong đó. Lưu vào thư mục ban-tin, tên file ban-tin-NĂM-THÁNG-NGÀY.html.

Lịch và email chỉ đọc, không gửi hay sửa gì. Không tìm được thông tin nào thì ghi "chưa có", đừng đoán. Xong thì báo mình một câu, nêu việc cần chú ý nhất hôm nay.` },
  "P19": { bai: "L15", ten: "Hẹn giờ bằng một câu", t: `Mỗi sáng từ thứ Hai đến thứ Sáu lúc 8:00, đọc ban-tin/yeu-cau.md rồi làm bản tin của ngày hôm đó, lưu vào thư mục ban-tin. Tạo lịch chạy trên máy này giúp mình, rồi chỉ mình cách chạy thử ngay.` },

  "P21": { bai: "L16", ten: "Phỏng vấn kỹ để làm hồ sơ", t: `Mình sắp làm một trang web giới thiệu bản thân. Phỏng vấn mình trước để có nội dung.

Hỏi từng câu một, đợi mình trả lời rồi mới hỏi tiếp. Hỏi về: việc đang làm và làm bao lâu, việc trước đó, kết quả đáng kể kèm con số, một dự án tiêu biểu, thế mạnh, trang dành cho ai, người xem nên làm gì sau khi đọc, và cách liên hệ mình muốn hiện ra.

Trả lời nào chung chung thì hỏi thêm một lần để có ví dụ. Con số nào nghe chưa rõ thì hỏi lại, và hỏi mình có muốn công khai không.

Ghi từng câu trả lời vào ho-so.md ngay lúc đó. Hỏi xong, tóm tắt lại và nói hồ sơ còn thiếu gì. Khoan dựng trang.` },

  "W1": { bai: "L16", ten: "Trang web, bước 1: phỏng vấn rồi dựng trang", t: `Mình muốn làm một trang web giới thiệu bản thân và công việc. Mình không biết lập trình, nên bạn làm giúp từ đầu đến cuối.

Trước tiên hãy phỏng vấn mình:
- Hỏi từng câu một, tối đa 8 câu, đợi mình trả lời rồi mới hỏi tiếp.
- Cần biết: mình là ai, làm việc gì, kết quả nào đáng kể, thế mạnh, trang này cho ai xem, người xem nên làm gì sau khi đọc, mình thích kiểu trang và màu nào.
- Câu nào mình trả lời chung chung thì hỏi lại một lần để có ví dụ cụ thể. Mình nói "bỏ qua" thì sang câu khác.
- Mình trả lời câu nào thì ghi luôn câu đó vào ho-so.md, đừng để dồn tới cuối.

Hỏi xong, tóm tắt lại trong 5 dòng để mình xác nhận. Mình đồng ý thì dựng trang ngay:
- Một trang duy nhất, lưu thành index.html, bằng tiếng Việt, xem tốt trên cả điện thoại và máy tính.
- Chỉ dùng thông tin mình đã trả lời, không tự thêm thành tích hay con số. Chỗ nào thiếu thì để trống và báo mình.
- Không đưa số điện thoại, địa chỉ nhà, thông tin nội bộ của công ty lên trang.

Làm xong, tự mở ra kiểm tra chữ và bố cục, sửa lỗi rồi mở cho mình xem.` },
  "W0": { bai: "L16", ten: "Trang web: làm tiếp khi lỡ dừng giữa chừng", t: `Đọc ho-so.md, hỏi tiếp những phần còn thiếu, rồi dựng trang index.html cho mình.` },
  "W5a": { bai: "L17", ten: "Trang web, bước 5: sửa một chỗ", t: `Chữ phần giới thiệu to hơn một chút, các phần khác giữ nguyên. Sửa xong mở lại cho mình xem.` },
  "W5b": { bai: "L17", ten: "Trang web, bước 5: theo phong cách một trang mình thích", t: `Mình thích cách trình bày của trang trong ảnh này. Sửa trang của mình theo phong cách đó, không chép nội dung, hình ảnh hay logo của họ.` },
  "W2": { bai: "L18", ten: "Trang web, bước 2: rà trước khi đưa lên mạng", t: `Kiểm tra trang web giúp mình trước khi công khai. Liệt kê: thông tin cá nhân hoặc thông tin công ty không nên để người ngoài thấy, thông tin không có trong ho-so.md, lỗi chính tả, nút bấm hoặc link bị hỏng. Khoan sửa, để mình quyết định từng mục.` },
  "W4": { bai: "L18", ten: "Trang web, bước 4: đưa lên mạng", t: `Đưa trang web này lên mạng bằng GitHub Pages, tên tài khoản của mình là TEN-GITHUB. Tạo kho công khai tên TEN-GITHUB.github.io. Máy thiếu công cụ nào thì báo mình trước khi cài. Mình tự đăng nhập, bạn không hỏi mật khẩu. Chỉ đưa các file của trang web lên, không đưa ho-so.md. Trước khi công khai, cho mình xem danh sách file sẽ đưa lên. Trang chạy được thì gửi mình đường link.` },
  "W5c": { bai: "L18", ten: "Trang web, bước 5: cập nhật trang trên mạng", t: `Lưu thay đổi này kèm một ghi chú ngắn, rồi cập nhật trang web trên GitHub. Vẫn không đưa ho-so.md lên.` }
};

/* ====================================================================
   BÀI TẬP      noi: "lop" làm tại lớp, "nha" làm ở nhà
   ==================================================================== */
window.BAI_TAP = [
  { ma: "BT1.1", bai: "L01", noi: "lop", kieu: "Hỏi Claude", ten: "AI làm tốt việc gì trong ngành mình", t: "Dán lời nhắn này, điền nghề của bạn vào chỗ trong ngoặc.", lenh: ["BT1.1"] },
  { ma: "BT1.2", bai: "L01", noi: "lop", kieu: "Thử ngay", ten: "Chọn một việc làm mỗi tuần", t: "Ghi lại hai thứ: việc đó mất bao lâu, và thế nào thì gọi là xong. Con số này để so lại sau khi dùng Claude." },
  { ma: "BT2.1", bai: "L02", noi: "lop", kieu: "Hỏi Claude", ten: "Agent, kể bằng nghề của mình", t: "Nghe Claude giải thích “agent” bằng một ví dụ trong ngành bạn.", lenh: ["BT2.1"] },
  { ma: "BT3.1", bai: "L03", noi: "lop", kieu: "Thử ngay", ten: "Tóm tắt 3 biên bản họp", t: "Tải [thư mục thực hành](../tai-ve/thuc-hanh-bien-ban.zip), giải nén, mở thư mục `thuc-hanh-bien-ban` trong thẻ Code rồi dán lời nhắn. Xong thì mở `tom-tat-hop.md`, so với bảng kết quả mẫu ở [bài 3](#/L03/5).", lenh: ["P01"], ket: ["Chưa cài xong ứng dụng thì chụp màn hình bước đang kẹt, hỏi Claude Chat cần làm gì tiếp."] },
  { ma: "BT5.1", bai: "L05", noi: "lop", kieu: "Hỏi Claude", ten: "File này có gì không nên gửi đi", t: "Thử với một file không mật. Nhớ rằng Claude đọc file nào thì file đó đã được gửi đi.", lenh: ["BT5.1"] },
  { ma: "BT5.2", bai: "L05", noi: "lop", kieu: "Thử ngay", ten: "Tắt công tắc huấn luyện", t: "Vào **Settings > Privacy**, tắt **“Help improve our AI models”**.", ket: ["Không thấy công tắc thì chụp màn hình Settings hỏi Claude.", "Dùng gói Team hay Enterprise thì mặc định dữ liệu không bị đem đi huấn luyện."] },
  { ma: "BT6.1", bai: "L06", noi: "lop", kieu: "Thử ngay", ten: "Một việc của mình, đủ năm phần", t: "Chọn một việc hay làm, điền vào khung này, rồi giao bằng giọng nói.", lenh: ["P10"], ket: ["Đọc chính tả không ra tiếng Việt thì xem [trang K3 của Nhật Anh](https://nhatanh.ai/claude-zero/#/K3) để thêm tiếng Việt vào máy."] },
  { ma: "BT6.2", bai: "L06", noi: "lop", kieu: "Hỏi Claude", ten: "Lời giao này còn thiếu gì", t: "Dán lời giao vừa viết, để Claude chỉ ra chỗ nó phải đoán.", lenh: ["BT6.2"] },
  { ma: "BT7.1", bai: "L07", noi: "lop", kieu: "Hỏi Claude", ten: "Việc nào nên thành skill trước", t: "Kể vài việc hằng tuần của bạn rồi hỏi.", lenh: ["BT7.1"] },
  { ma: "BT7.2", bai: "L07", noi: "lop", kieu: "Thử ngay", ten: "Xem skill đang có, cài thêm một bộ", t: "Gõ `/skills` xem đang có gì. Rồi bấm nút **+** > **Plugins** > **Add plugin**, cài bộ **document-skills**." },
  { ma: "BT8.1", bai: "L08", noi: "lop", kieu: "Thử ngay", ten: "File của mình thành bài thuyết trình", t: "Chọn một file có sẵn trong máy, **không chọn file mật**. Dán lời nhắn, rồi xem và góp ý. Bản đầu chưa ra kịp thì cứ để Claude chạy tiếp trong lúc học bài 9.", lenh: ["BT8.1"] },
  { ma: "BT14.1", bai: "L14", noi: "lop", kieu: "Hỏi Claude", ten: "API và MCP, kể bằng quán ăn", t: "Đọc câu trả lời, so với chuyện quán ăn trong bài.", lenh: ["BT14.1"] },
  { ma: "BT14.2", bai: "L14", noi: "lop", kieu: "Thử ngay", ten: "Nối Google Calendar", t: "Bấm nút **+** > **Connectors**, chọn Google Calendar, đăng nhập Google, bấm cho phép. Lần đầu dùng, Claude sẽ hỏi quyền. Nối xong thì hỏi:", lenh: ["BT14.2"], ket: ["Không thấy mục Connectors thì cập nhật ứng dụng rồi mở lại."] },
  { ma: "BT15.1", bai: "L15", noi: "lop", kieu: "Thử ngay", ten: "Bản tin buổi sáng của mình", t: "Dán lời nhắn, trả lời Claude xem mình muốn đọc gì mỗi sáng, rồi chờ bản tin đầu tiên.", lenh: ["P18"] },
  { ma: "BT16.1", bai: "L16", noi: "lop", kieu: "Thử ngay", ten: "Trang web cá nhân", t: "Tạo một thư mục trống tên `trang-web-cua-toi`, mở nó trong thẻ Code, chọn chế độ **Accept edits** ở ô cạnh nút gửi. Dán lời nhắn rồi trả lời bằng giọng nói cho nhanh. Trang chưa xong thì để Claude chạy tiếp trong lúc học bài 17.", lenh: ["W1"], ket: ["Lỡ dừng giữa chừng: mở phiên mới trong đúng thư mục đó, dán lời nhắn “làm tiếp” dưới đây."], lenhKet: ["W0"] },
  { ma: "BT18.1", bai: "L18", noi: "lop", kieu: "Thử ngay", ten: "Tạo tài khoản và go live", t: "Làm ba bước. Xong thì mở link trên điện thoại.", buoc: [
      { ten: "Rà thông tin riêng tư", t: "Claude liệt kê, bạn trả lời mục nào giữ, mục nào bỏ.", lenh: ["W2"] },
      { ten: "Tạo tài khoản GitHub", t: "Mở [github.com/signup](https://github.com/signup), đăng ký bằng email hoặc tài khoản Google. Chọn tên ngắn, chỉ gồm chữ không dấu, số và dấu gạch ngang. Tự đặt mật khẩu, làm bước xác minh, nhập mã GitHub gửi vào email. **Không gửi mật khẩu hay mã này cho Claude.** Gói Free là đủ. Có tài khoản rồi thì bỏ qua." },
      { ten: "Đưa trang lên mạng", t: "Thay `TEN-GITHUB` bằng tên tài khoản của mình, viết chữ thường. Địa chỉ trang sẽ là `https://TEN-GITHUB.github.io`.", lenh: ["W4"] } ],
    ket: ["Vừa lên đã lỗi 404 thì đợi vài phút, rồi nhờ Claude kiểm tra trạng thái Pages.", "Chưa kịp thì làm tiếp ở nhà."] },

  { ma: "BT3.2", bai: "L03", noi: "nha", kieu: "Hỏi Claude", ten: "Context window là gì", t: "Nghe Claude giải thích, rồi trả lời 3 câu nó hỏi lại.", lenh: ["BT3.2"] },
  { ma: "BT3.3", bai: "L03", noi: "nha", kieu: "Thử ngay", ten: "Tìm 5 việc nên giao cho Claude", t: "Để Claude phỏng vấn bạn. Giữ lại danh sách 5 việc để làm dần.", lenh: ["P02"] },
  { ma: "BT8.2", bai: "L08", noi: "nha", kieu: "Làm tiếp", ten: "Chỉnh bài thuyết trình đến khi ưng", t: "Xem kết quả, hỏi Claude chỗ nào nó chưa chắc, rồi góp ý từng chỗ một.", lenh: ["BT8.2"] },
  { ma: "BT8.3", bai: "L08", noi: "nha", kieu: "Thử ngay", ten: "Lưu cách làm thành skill", t: "Làm ngay trong phiên vừa rồi. Sau đó mở phiên mới, đưa một file khác, gọi skill và so hai kết quả.", lenh: ["BT8.3"] },
  { ma: "BT15.1N", hien: "BT15.1", bai: "L15", noi: "nha", kieu: "Làm tiếp", ten: "Góp ý bản tin, rồi hẹn giờ", t: "Góp ý đến khi ưng. Rồi hẹn cho nó tự chạy mỗi sáng: nói một câu (P19), hoặc tự tạo trong Routines và dán P28.", lenh: ["P19", "P28"], ket: ["Lịch chạy bị treo thì mở phiên đó ở thanh bên, trả lời câu xin quyền."] },
  { ma: "BT17.1", bai: "L17", noi: "nha", kieu: "Làm tiếp", ten: "Sửa trang web đến khi ưng", t: "Nhìn trang rồi nói điều muốn đổi, mỗi lần một thay đổi. Có trang nào mình thích thì chụp màn hình, dán kèm lời nhắn thứ hai. Sửa xong thì cập nhật trang trên mạng bằng lời nhắn thứ ba.", lenh: ["W5a", "W5b", "W5c"] },
  { ma: "BT19.1", bai: "L19", noi: "nha", kieu: "Trong tuần đầu", ten: "Dựng bộ não thứ hai", t: "Làm xong sáu bước ở phần [Tự dựng bộ não](#/L19/3). Bộ não mẫu: file `Bo_nao_thu_2.zip` trong [thư mục Drive của lớp](https://drive.google.com/drive/folders/1novZY9Y9WtnT9USokV5yvUR3whrpX-4R)." },
  { ma: "BT19.2", bai: "L19", noi: "nha", kieu: "Không bắt buộc", ten: "Cài Zalo bot cơ bản", t: "Cài theo năm bước ở phần [Tự cài Zalo bot](#/L19/6), chạy thử với một người quen. File cài: `Zalo-Bot-Co-Ban.zip` trong [thư mục Drive của lớp](https://drive.google.com/drive/folders/1novZY9Y9WtnT9USokV5yvUR3whrpX-4R). Nhớ dùng số Zalo phụ." }
];

/* ====================================================================
   LỆNH GÕ VÀ PHÍM      ui: true là nút bấm, phím tắt, không phải lệnh gõ
   ==================================================================== */
window.LENH = [
  { c: "/doctor", t: "Kiểm tra phần cài đặt có vấn đề gì không", bai: ["L03"] },
  { c: "/rewind", phu: "hoặc Esc hai lần", t: "Trở lại một thời điểm trước đó, lấy lại file như lúc Claude chưa sửa", bai: ["L04"] },
  { c: "/skills", t: "Xem đang có những skill nào", bai: ["L07"] },
  { c: "/plugin marketplace add anthropics/skills", t: "Thêm kho skill của Anthropic", bai: ["L07"] },
  { c: "/plugin install document-skills@anthropic-agent-skills", t: "Cài bộ Word, Excel, PowerPoint, PDF", bai: ["L07"] },
  { c: "/thuyet-trinh-quy-trinh", t: "Ví dụ gọi thẳng một skill bằng tên. Skill của bạn tên gì thì gõ tên đó", bai: ["L08"] },
  { c: "/init", t: "Nhờ Claude soạn nháp CLAUDE.md từ những gì có trong thư mục", bai: ["L10"] },
  { c: "/memory", t: "Mở CLAUDE.md và phần ghi nhớ tự động", bai: ["L10"] },
  { c: "/context", t: "Xem mặt bàn đầy tới đâu, thứ gì chiếm nhiều chỗ", bai: ["L11"] },
  { c: "/compact", t: "Gom cuộc trò chuyện thành bản tóm tắt để làm tiếp", bai: ["L11"] },
  { c: "/clear", t: "Dọn sạch bàn cho việc mới. File, sổ, skill vẫn còn", bai: ["L10", "L11"] },
  { c: "/resume", t: "Mở lại một cuộc trò chuyện cũ", bai: ["L11"] },
  { c: "/usage", t: "Xem đã dùng bao nhiêu hạn mức", bai: ["L12"] },
  { c: "/model", phu: "hoặc ô cạnh nút gửi", t: "Chọn model", bai: ["L13"] },
  { c: "/effort", t: "Chọn mức suy nghĩ, từ low tới max", bai: ["L13"] },
  { c: "@tên-file", ui: true, t: "Chỉ đúng file cần đọc", bai: ["L04"] },
  { c: "Esc", ui: true, t: "Nhấn một lần để dừng Claude giữa chừng", bai: ["L04"] },
  { c: "Shift + Tab", ui: true, t: "Đổi chế độ quyền khi dùng Claude Code trong terminal. Trong ứng dụng thì bấm ô cạnh nút gửi", bai: ["L04"] },
  { c: "Ctrl + ;", phu: "Mac: Cmd + ;", ui: true, t: "Mở side chat để hỏi thêm mà không ảnh hưởng việc đang chạy", bai: ["L03"] },
  { c: "Win + H", phu: "Mac: Fn hai lần", ui: true, t: "Bật đọc chính tả để nói thay vì gõ", bai: ["L06"] },
  { c: "Nút + > Plugins > Add plugin", ui: true, t: "Tìm và cài bộ skill", bai: ["L07"] },
  { c: "Nút + > Connectors", ui: true, t: "Nối Google Calendar, Gmail và dịch vụ khác", bai: ["L14", "L15"] },
  { c: "Routines > New routine > Local", ui: true, t: "Hẹn giờ cho một việc tự chạy trên máy", bai: ["L15"] },
  { c: "Settings > Privacy", ui: true, t: "Nơi tắt công tắc dùng dữ liệu để huấn luyện", bai: ["L05"] }
];
