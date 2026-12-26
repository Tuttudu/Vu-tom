# Vụ Tôm

Game quản lý ao tôm, pixel art góc nhìn từ trên xuống, chạy trên trình duyệt (máy tính và điện thoại). Chữ trong game là tiếng Việt, giọng miền Tây. Trả lời tôi bằng tiếng Việt.

## Hiện trạng
- JavaScript thuần: không framework, không bước build, không file ảnh. Hình vẽ bằng code trên canvas, font VT323 nhúng sẵn trong CSS. Mở thẳng `index.html` là chơi được, không cần máy chủ.
- Nhịp thời gian: `GIAY_MOI_GIO` trong `js/trang-thai.js` (1 giờ game = 9, 6 hoặc 3 giây thật; người chơi chọn, nhớ ở khóa `vutom1_nhip`). Giờ hết cữ ăn: `HET_CU` trong `js/mo-phong.js`. Việc gì ảnh hưởng tới tôm phải tính theo giờ trong game, không theo giây thật. Làm cùng một việc phải tốn số giờ game như nhau ở Vừa và Nhanh: tốc độ đi và việc nào chờ theo giây thật thì nhân hoặc chia cho `mauGap()`; ở Chậm người đi nhanh như Vừa.
- Một ao, nhiều vụ nối tiếp, mỗi vụ 30 ngày. 1 ngày trong game ~ 3 ngày thật. Tiền tính bằng triệu đồng.

## Cấu trúc file
`index.html` chỉ có khung HTML và danh sách script, nạp theo đúng thứ tự này:
1. `js/mo-phong.js`: mô phỏng ao, số liệu, giá, bệnh, thời tiết; kèm `R`, `cl`, `TAU` dùng chung.
2. `js/trai.js`: phần trại giữ lại qua từng vụ `moiTrai`, tách bản lưu cũ `tachTrai`, tiền và các bước nghỉ vụ. Không đụng DOM.
3. `js/lu.js`: đặt lú: bắt được gì, độ sung từng cọc, giỏ đồ, sổ tay. Không đụng DOM.
4. `js/viec-nho.js`: việc nhờ: mẫu việc và lời thoại `VIEC`, lịch nhờ, nhận, giao, trễ hẹn. Không đụng DOM.
5. `js/hinh-anh.js`: nền đất, nhân vật, nhà cửa, biểu tượng; danh sách vật thể `props` và va chạm `solid`.
6. `js/anh-sang.js`: bóng đổ theo giờ, tông màu trong ngày, đèn đêm, đom đóm (chỉ để nhìn).
7. `js/mat-nuoc.js`: mặt ao và kênh: màu nước `mauNuoc`, phản chiếu, sóng, bọt quạt, vòng mưa (chỉ để nhìn).
8. `js/tom.js`: hình con tôm theo cỡ, búng nước khi rải thức ăn, nổi đầu khi thiếu oxy (chỉ để nhìn).
9. `js/canh-vat.js`: cảnh vật trang trí không va chạm: cỏ, lau sậy, rào, xe máy, dây phơi, lục bình (chỉ để nhìn).
10. `js/chuyen-dong.js`: gió lay cây cỏ (khung vẽ sẵn), khói bếp, chuồn chuồn (chỉ để nhìn).
11. `js/ve-lu.js`: hình cọc, lú, người cúi kéo dây (chỉ để nhìn).
12. `js/trang-thai.js`: biến trạng thái (`S`, `me`, `sel`...), vẽ khung hình `draw`, cập nhật `tick`; kèm `$`, `calm`.
13. `js/tuong-tac.js`: các điểm tương tác `SPOTS`, dụng cụ, cho ăn, ngủ, mua bán.
14. `js/dat-lu.js`: động tác đặt và kéo lú `lam`, bảng ở cọc, giỏ đồ, sổ tay.
15. `js/bang-viec.js`: bảng việc nhờ, lời nhờ, giao việc, dấu trên đầu người, đàn gà đi lạc.
16. `js/nghi-vu.js`: các màn giữa hai vụ `NGHI`, kết thúc vụ `finish`, bảng mật độ `MAT_DO`, vào vụ mới `vaoVu`, mở lại bản lưu `tiepTuc`.
17. `js/giao-dien.js`: hộp thoại `say`, bảng chỉ số `hud`, gợi ý `hint`.
18. `js/am-thanh.js`: thư viện `taoAmThanh(ctx)`: nhạc, tiếng nền, hiệu ứng tạo bằng Web Audio. File của chủ dự án, giữ nguyên nội dung, đừng sửa giai điệu, âm sắc hay âm lượng.
19. `js/dieu-am.js`: nối thư viện đó với game: mở `AudioContext`, chọn bài và tiếng nền, `keu(tên)`, cài đặt âm lượng `bangAm`.
20. `js/che-do-thu.js`: chế độ thử, chỉ bật trên localhost: nút nhảy tới ngày 28 với ao tốt hoặc ao lỗ, tới sáng thăm lú, tạo việc nhờ, ở màn hình tựa và bảng Tạm dừng.
21. `js/luu-game.js`: lưu và mở game, bắt đầu vụ, phím và cảm ứng, vòng lặp `frame`, `boot`, `window.VT` cho playtest.

`css/giao-dien.css`: toàn bộ kiểu dáng và font.

## Hàm chính của phần mô phỏng
- Trạng thái có hai phần, lưu chung một khóa, luôn là JSON thuần:
  - `S`: vụ đang nuôi (ao, tôm, ngày, thời tiết, bệnh, chi phí của vụ).
  - `S.trai`: trại, đi theo qua từng vụ. `money` (âm là đang nợ), `fans`, `gen`, `net`, `item` (vật tư còn dư), `soVu`, `su` (lịch sử các vụ).
- Nghỉ vụ: `S.trai.nghi.buoc` đi qua `can` > `ketqua` > (`nosau`) > `caitao` > `so` (qua lại `coba`, `matdo`) > vụ mới; `xetNo` đưa vào `nosau` khi phần vay còn lại không đủ `VON_VU` để nuôi trọn một vụ 60 con/m² (`thieuNo`). Từ đó có ba ngả: `banbot`, chú Sáu ứng vốn (`ungVon`, mỗi trại một lần), hoặc `traao` > `doitrai`.
- Vụ có ứng vốn: `S.ung` ghi tiền ứng, `sell` trừ lại dần, `giaChu` hạ giá cả vụ. Hai số chỉnh được là `UNG` và `GIAM_UNG`. Mỗi hàm trong `js/trai.js` (`lenCan`, `chotVu`, `traChiPhi`, `thaVu`) đổi tiền và đổi bước cùng lúc, giao diện lưu ngay; các màn chỉ vẽ lại từ bản lưu, không tự trừ tiền. Lúc nuôi thì `nghi` là null.
- Chi phí gia đình `GIA_DINH`, cải tạo ao `CAI_TAO` (giá, đáy dơ, mầm bệnh), lãi lúc nghỉ `LAI_NGHI`, giá bán lại `BAN_LAI` ở đầu `js/trai.js`, đều là ước lượng. Chi phí gia đình và cải tạo không tính vào lời lỗ của vụ.
- `S.trai.chi` cộng dồn chi giữa vụ và tiền bán thiết bị; vốn + lời các vụ − thiết bị + bán lại − chi + tiền đặt lú (`chi.lu`) + tiền công việc nhờ (`chi.viec`) + tiền ứng chưa trừ phải luôn bằng `money`. `S.dau` chép trại lúc chuẩn bị thả, `choiLai` dùng để chơi lại vụ vừa thua (vụ 1 thì chọn lại mật độ với vốn ban đầu).
- Lý do thua: `ghiChet` ghi số tôm chết và sức mất theo nguyên nhân (`S.chet`, `S.suc`), `S.hut` là gam hụt; `lyDoLo` quy ra tiền rồi lấy cái lớn nhất, chữ nằm ở `LY_THUA`. Sửa hệ số chết trong `hour()` thì sửa cả `ghiChet`.
- Cho ăn nhanh (`js/tuong-tac.js`): `nhanLam`/`thaLam`/`demGiu`, giữ `GIU` giây thì rải `S.raiQua[cữ]`; `lyDoMoHop` liệt kê khi nào phải mở hộp. `S.sang` là lần xem sàng gần nhất.
- Sàng ăn: `S.tray.muc` là kg đã rải chia kg tôm ăn được; dưới 0,7 đói lắm, 0,7 tới 0,95 còn đói, 0,95 tới 1,02 vừa đủ, trên nữa là dư. `S.tray.yeu` là các lý do làm tôm ăn yếu lúc rải, có thì không khuyên tăng cám. `theoSang(tray)` cho hệ số cữ sau, bot dùng chung.
- Tiền mua thiết bị là đầu tư của trại: `S.dauTu` (mua cho vụ này) và `S.trai.dauTu` (cộng dồn), không nằm trong `S.cost` nên không vào `profit(S)`. Mua gì cũng ghi qua `ghiMua`.
- `newGame(mậtĐộ,trại,cảiTạo)` tạo `S` cho vụ mới và trừ tiền giống; không đưa trại vào thì mở trại mới.
- `hour(S,h)` chạy một giờ: oxy, khí độc, pH, sức tôm, tôm chết, tiền điện.
- `feed(S,kg)` cho ăn một cữ. `night(S)` chạy tới 6 giờ sáng, gồm bệnh, sự kiện, giá.
- `forecast(S,kg)` dự báo oxy thấp nhất đêm nay, tính thử như vừa rải thêm `kg`. `sell(S,tỉLệ)` bán tôm.
- `S.n`, `S.w` là số thật; `S.estN`, `S.estW` là số người chơi ước lượng. Giao diện chỉ được hiện số ước lượng. Ngoại lệ: chú Sáu bắt mẫu tại chỗ nên nói size và giá mỗi ký thật; tổng tiền thì vẫn theo `S.estN`, hiện dạng khoảng (`giaUoc`, `khoang`).
- Phần cho ăn: `trangCu(S,c)` trạng thái cữ sáng/chiều; `tangUoc`, `tangToiDa`, `giaUoc`, `ghiUoc` tính số cho cảnh báo và báo cáo sáng, chỉ từ số ước lượng. `S.an`, `S.bo`, `S.doi` theo dõi đói; `S.tieu` là kg thức ăn còn trong bụng, làm tốn oxy; `S.hist` là `[ngày, size ước lượng]` cho biểu đồ.
- `nangCap(s)` chuyển bản lưu cũ lên `BAN` (hiện là 7). Bản lưu thật của các đời trước nằm ở `tools/ban-luu-cu/`, dùng để kiểm tra; tăng `BAN` thì thêm một bản.
- Đặt lú (`js/lu.js`), số nào cũng là ước lượng:
  - `S.trai.lu` giữ qua các vụ: `so` số lú, `cho` tính chất từng cọc (xáo một lần lúc đặt lú đầu tiên, không nói cho người chơi biết), `tru` độ sung (1 là thường), `uom` phần sung sắp có nhờ thả con nhỏ, `sotay`, `bo` bộ sưu tập món hiếm (mỗi món gặp mấy lần), `rua` số đêm còn hên nhờ thả rùa. `S.lu` theo vụ: `dat` sáu cọc (0 là trống, có lú thì `{moi, ngay, dem, bat, hiem, hong, mat}`), `gio`, `tien`. Tối đa `LU_TOI_DA` = 3 lú.
  - `datLu` > `night` gọi `demLu` > `ngamDem` thêm một đêm ngâm > `keoLu` > `conNho` (giữ hay thả) > `banGio`. `DEM_LU` là số lượt con vô lú và phần con bự của đêm 1, 2, 3; đêm 3 có thể gặp `RUI` (rách, rái cá, hao); quá 3 đêm hao `HAO_TRE` mỗi đêm. Đặt, kéo giờ nào cũng được. `deDinh` là khả năng dính theo chỗ, mồi, thời tiết, con nước (`conNuoc`) và độ sung.
  - Món hiếm `HIEM`: `gia` là bán được, không có `gia` là đồ lạ dành cho chuyện các nhân vật sau này, rùa thì thả tại chỗ. Khả năng gặp là `HIEM_DEM` theo đêm nhân mức hợp `hopHiem`; đổi `nuoc`, `troi`, `cho` thì sửa cả `goi` cho khớp. Kéo xong bấm một lần là đặt lại cùng mồi (`datLai`).
  - Đặt hoặc kéo mất `GIO_LU` giờ: người chơi thì đồng hồ chạy theo động tác trong `tick`, máy chơi dùng `quaGio`.
  - Tiền lú ghi qua `tienLu`, không vào `profit(S)`. Tiền mua lú là đầu tư của trại. Hết vụ `donLu` bán nốt đồ trong giỏ. Muốn chỉnh thu nhập thì sửa `GIA_DO`.
- Việc nhờ (`js/viec-nho.js`), số nào cũng là ước lượng:
  - `S.viec` theo vụ: `lich` ngày có người nhờ, `moi` (tối đa 2), `nhan` (tối đa 3), `da` mẫu đã nhờ (không lặp trong vụ), `nghi` ai đang thôi nhờ vì mình trễ, `muon` dàn quạt đang cho mượn, `tien`, `xong`. Máy may rủi riêng `rViec`, không gọi `R()` để khỏi làm lệch số liệu ao.
  - Thêm mẫu thì thêm một mục trong `VIEC`: lời nhờ hai, ba câu nói rõ vì sao cần, `can`, `nut`, `duoc` (người chơi làm nổi không), `khoe` (chỉ ra khi ao anh Tư không bệnh, tức `S.neighbor` bằng 0), `ket` (còn kẹt gì), `lam`. Khoảng nửa số mẫu có `lu: 1`, hạn ít nhất 4 ngày. `demViec` chạy mỗi đêm, `donViec` lúc hết vụ.
  - Tiền công ghi qua `tienViec`, không vào `profit(S)`; riêng việc bán tôm cho chú Sáu là tiền bán tôm. Chưa có điểm thân thiện. Việc bán 300 kg không tính vào hai lần thu tỉa (`S.cuts`).
- Câu ngày thường và câu chào (`LOI_BA`, `LOI_SAU`, `LOI_TU` trong `js/tuong-tac.js`) bốc bằng `bocCau`: không lặp câu người đó vừa nói, không gọi `R()`. Con nước gọi là nước rong và nước kém, không viết "nước lớn".
- Âm thanh (`js/dieu-am.js`):
  - Cả game một `ctxAm`, chỉ tạo trong `moAm` lúc người chơi bấm hoặc nhấn phím; máy không có Web Audio thì `am` là null và game vẫn chạy.
  - `dongBoAm` chạy mỗi khung hình, so trạng thái game với cái đang phát, khác mới gọi `am`: bài theo giờ `baiHopGio`, tiếng nền `nenHop`, mức âm lượng (mở hộp thoại còn một nửa, màn nghỉ vụ để đủ). Tạm dừng, sang tab khác hoặc tắt hết thì `suspend`, và phải tắt luôn tiếng nền, vì mưa, dế, chim đặt tiếng theo đồng hồ thật, để đó sẽ dồn lại kêu một lượt.
  - Phát hiệu ứng thì gọi `keu(tên)`, đừng gọi thẳng `am.keu`. Các tiếng gọi trong cùng một lượt được gom lại: có tiếng của việc thì bỏ `bam`, `moHop`, `dongHop`, nên một việc chỉ kêu một tiếng. Tiếng theo khung hình (bước chân, `canhBao`, gà) nằm ở `tickAm`; `canhBao` dùng cùng mức với thanh đỏ ở bảng chỉ số.
  - Âm lượng nhớ theo máy ở khóa `vutom1_am` (`{nhac, keu, nen, tat}`), không nằm trong `S`.

## Quy tắc
- Dùng `<script src>` thường, không dùng `type="module"`/`import`: trình duyệt chặn module khi mở file trực tiếp từ máy.
- Các file JS dùng chung phạm vi toàn cục: không đặt trùng tên `const`/`let`/`function` ở cấp ngoài cùng, và giữ thứ tự nạp. Thêm file mới thì thêm vào `index.html` và danh sách ở trên.
- Phần mô phỏng không được đụng tới canvas hay DOM.
- Đổi cấu trúc `S` thì phải tăng `S.v` và chuyển đổi được bản lưu cũ (khóa localStorage `vutom1`).
- Hình, nhạc, nhân vật đều là bản gốc. Không lấy hay bắt chước tài nguyên của Stardew Valley.
- Số liệu nuôi tôm hiện là ước lượng. Không tự bịa số mới rồi coi là số thật: hỏi tôi, hoặc ghi chú rõ là ước lượng.
- Mỗi lần chỉ làm một tính năng, chơi thử được ngay. Không tự thêm tính năng ngoài yêu cầu.

## Kiểm tra
`pip install playwright && playwright install chromium`, rồi `python3 tools/playtest.py`.
Lệnh này cho máy chơi 200 vụ mỗi mật độ, thêm 400 vụ cho từng kiểu một cữ, xen kẽ, đủ hai cữ, đi thử mọi điểm tương tác và chụp ảnh vào `tools/shots/`.
Chạy sau mỗi thay đổi số liệu hoặc điều khiển. Kết quả phải giữ:
- Không có lỗi JavaScript.
- Chỉ cho ăn rồi ngủ (`skill` 0): đa số lỗ.
- Chăm kỹ (`skill` 1): trung vị có lời ở 60, 120, 200 con/m²; 300 con/m² rất dễ lỗ.
- Đủ hai cữ hơn rõ một cữ và xen kẽ ở 60, 120, 200 con/m², và không lệch quá 15% so với mốc `TRUOC` trong `tools/playtest.py`. Mốc đặt lại ở bản `7fe30e1`: trước đó sàng ăn báo "vừa sạch" khi rải thiếu, nên bot theo sàng mà cho ăn thiếu, tôm chỉ về size 46. Sàng báo đúng thì bot cho ăn đủ, tôm về size 38, lời ở 120 con/m² từ 68 lên 122 triệu. Số liệu nuôi tôm không đổi.
- Đêm dự báo oxy dưới 3 mà quạt chạy hết: cho nửa cữ chiều phải lợi hơn cho đủ.

`python3 tools/test-nhieu-vu.py` kiểm tra bản lưu cũ, tắt hẳn trình duyệt rồi mở lại ở từng bước nghỉ vụ, tiền và đồ mang sang vụ sau, nợ và trả ao, cho ăn nhanh, lý do thua, và chụp ảnh `nghi-*.png`, `b-*.png`. Chạy sau khi sửa phần lưu, tiền hoặc nghỉ vụ. Lời lỗ in trong playtest có trừ tiền thiết bị, để so với mốc cũ. Playtest có thể chạy riêng `playtest.py so` (mô phỏng) và `playtest.py man` (màn hình) cùng lúc cho nhanh.
Muốn chơi thử nhanh khúc cuối vụ và nghỉ vụ: chạy `python3 -m http.server 8000 --bind 127.0.0.1` rồi mở `http://localhost:8000`, bấm nút Thử.
`python3 tools/chuoi_vu.py` cho máy chơi khá 5 vụ nối tiếp, 300 lượt mỗi mật độ, cải tạo kỹ và sơ sài; in tiền mặt sau từng vụ, tỉ lệ trả ao và bảng định giá máy cho ăn. Phải giữ: trung vị tiền tăng qua từng vụ, 120 con/m² trả ao dưới 10%, kỹ hơn sơ sài; lệch thì chỉ chỉnh chi phí gia đình và cải tạo ao. Vụ gỡ bằng tiền ứng: 30 tới 50% đủ sức thả tiếp; lệch thì chỉ chỉnh `UNG`, `GIAM_UNG`. Ô nào lệch `tools/moc_chuoi.json` thì in mốc -> mới.
Cạnh bot chăm kỹ có bot chơi thường: quên 5% số cữ (`QUEN`, ước lượng), hai ngày xem sàng một lần, bảy ngày chài một lần, xử lý khí độc, đáy dơ và oxy (bật, mua quạt) trễ một ngày. Mục tiêu tham khảo ở 120 con/m²: 15 tới 35% số vụ lỗ, trả ao dưới 15% sau 5 vụ. Lệch thì báo tôi, không tự chỉnh.
Máy có sẵn Chromium thì đặt biến `CHROME` trỏ tới nó, khỏi cài lại. `test-nhieu-vu.py` cũng tách được `luu` và `anh`.

`python3 tools/test-lu.py` kiểm tra đặt lú và chụp `lu-*.png`. `python3 tools/chuoi_vu.py 300 lu` so máy chỉ lo ao với máy siêng đặt lú qua 5 vụ; ở 120 con/m² tiền lú phải bằng 10 tới 15% lời một vụ (khoảng 20 triệu, 10 tới 12 chuyến ra kênh, 2 tới 4 món hiếm), và tiền sau vụ 5 không hơn quá 20%. `python3 tools/test-viec.py [luat|do|anh]` kiểm tra việc nhờ, đo thu nhập lú, số chuyến, món hiếm, giờ rảnh mỗi ngày, chụp `viec-*.png`; `python3 tools/test-viec.py bang` in bảng lời thoại. `python3 tools/mot_ngay.py` đo một ngày làm hết mọi việc cần bao nhiêu giờ trong game.

`python3 tools/test-am.py [luat|anh]` kiểm tra âm thanh: bài theo giờ, tiếng nền theo trời, mỗi việc một tiếng, một `AudioContext`, nhớ âm lượng, máy không có Web Audio; chụp `am-*.png`. `python3 tools/test-am.py lau 10` chơi liên tục 10 phút, đo bộ nhớ và khung hình. Chạy sau khi sửa âm thanh hoặc thêm chỗ gọi `keu`.

## Hướng đi dự kiến (chưa làm, chờ tôi chốt từng mục)
1. Máy cho ăn tự động (chờ tôi định giá theo bảng của `tools/chuoi_vu.py`).
2. Nâng cấp trại: lót bạt, ao lắng, thêm ao.
3. Tôm sú, mùa mưa và mùa khô.
4. Điểm thân thiện với cô Ba, chú Sáu, anh Tư, và chuyện riêng dùng mấy món đồ lạ (chờ tôi chơi thử việc nhờ rồi mới làm).
