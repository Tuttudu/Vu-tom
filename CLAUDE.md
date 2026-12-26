# Vụ Tôm

Game quản lý ao tôm, pixel art góc nhìn từ trên xuống, chạy trên trình duyệt (máy tính và điện thoại). Chữ trong game là tiếng Việt, giọng miền Tây. Trả lời tôi bằng tiếng Việt.

## Hiện trạng
- Tất cả nằm trong `index.html`: không framework, không bước build, không file ảnh. Hình vẽ bằng code trên canvas, font VT323 nhúng sẵn.
- Một ao, một vụ 30 ngày. 1 ngày trong game ~ 3 ngày thật. Tiền tính bằng triệu đồng.
- Trong script có các khối theo thứ tự: mô phỏng ao, hình ảnh, trạng thái và vòng lặp, tương tác, giao diện, âm thanh, lưu và điều khiển.

## Hàm chính của phần mô phỏng
- `newGame(mậtĐộ)` tạo trạng thái `S`. `S` phải luôn là JSON thuần để lưu được.
- `hour(S,h)` chạy một giờ: oxy, khí độc, pH, sức tôm, tôm chết, tiền điện.
- `feed(S,kg)` cho ăn một cữ. `night(S)` chạy tới 6 giờ sáng, gồm bệnh, sự kiện, giá.
- `forecast(S)` dự báo oxy thấp nhất đêm nay. `sell(S,tỉLệ)` bán tôm.
- `S.n`, `S.w` là số thật; `S.estN`, `S.estW` là số người chơi ước lượng. Giao diện chỉ được hiện số ước lượng.

## Quy tắc
- Phần mô phỏng không được đụng tới canvas hay DOM.
- Đổi cấu trúc `S` thì phải tăng `S.v` và chuyển đổi được bản lưu cũ (khóa localStorage `vutom1`).
- Hình, nhạc, nhân vật đều là bản gốc. Không lấy hay bắt chước tài nguyên của Stardew Valley.
- Số liệu nuôi tôm hiện là ước lượng. Không tự bịa số mới rồi coi là số thật: hỏi tôi, hoặc ghi chú rõ là ước lượng.
- Mỗi lần chỉ làm một tính năng, chơi thử được ngay. Không tự thêm tính năng ngoài yêu cầu.

## Kiểm tra
`pip install playwright && playwright install chromium`, rồi `python3 tools/playtest.py`.
Lệnh này cho máy chơi 200 vụ mỗi mật độ, đi thử mọi điểm tương tác và chụp ảnh vào `tools/shots/`.
Chạy sau mỗi thay đổi số liệu hoặc điều khiển. Kết quả phải giữ:
- Không có lỗi JavaScript.
- Chỉ cho ăn rồi ngủ (`skill` 0): đa số lỗ.
- Chăm kỹ (`skill` 1): trung vị có lời ở 60, 120, 200 con/m²; 300 con/m² rất dễ lỗ.

## Hướng đi dự kiến (chưa làm, chờ tôi chốt từng mục)
1. Tách `index.html` thành nhiều file, giữ nguyên cách chơi.
2. Chơi nhiều vụ nối tiếp, tiền lời mang sang vụ sau.
3. Nâng cấp trại: lót bạt, ao lắng, thêm ao.
4. Tôm sú, mùa mưa và mùa khô.
5. Thân thiết với cô Ba, chú Sáu và chuyện riêng của họ.
