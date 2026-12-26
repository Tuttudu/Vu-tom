/* ================= TRẠI (phần giữ lại qua từng vụ, không dính gì tới hình ảnh) ================= */
// S là vụ đang nuôi, S.trai là trại. Hết vụ thì tạo S mới, S.trai đi theo. Cả hai là JSON thuần, lưu chung một khóa.
const VON=80; // vốn lúc mở trại, triệu đồng
// money: tiền mặt, âm là đang nợ cô Ba; item: vật tư còn dư; soVu: số thứ tự vụ đang nuôi; su: lịch sử các vụ đã xong
const moiTrai=()=>({money:VON,fans:2,gen:0,net:0,item:{voi:2,vs:2,oxy:2},soVu:1,su:[]});
// bản lưu v1, v2 để tiền và thiết bị chung với vụ: gom lại thành trại đang nuôi vụ 1
function tachTrai(s){const t=moiTrai();for(const k of['money','fans','gen','net','item']){t[k]=s[k];delete s[k]}s.trai=t}
