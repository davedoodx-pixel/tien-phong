# Video TikTok "Kho biển"

Bộ dựng video giới thiệu toàn bộ biển trong kho, mỗi tập 3 đến 7 biển cùng chủ đề. Video dọc 1080x1920, 30 khung/giây.

## Quy ước
- Trong video và nội dung đăng: xưng "em", gọi "các bác".
- Người dẫn chuyện là nhân vật hoạt hình "Tiên Phong", nam, mặc vest đen cà vạt vàng (`src/NhanVat.tsx`), giọng "Quốc Tuấn" (`GIONG` trong `giong.py`), miệng cử động theo độ to của giọng. Không dùng nhân vật này để đóng vai khách hàng.
- Không nhắc giá tiền, không ghi số điện thoại, không hứa may mắn. Ý nghĩa con số ghi là cách đọc dân gian.
- Biển trúng đấu giá chỉ chuyển nhượng kèm theo xe đã gắn biển.
- Tệp kho tải về có giá nên nằm trong `.cache/`, không đưa lên repo. Video, giọng và `node_modules` cũng vậy.

## Tệp chính
- `tap.json`: danh sách tập cố định, đủ mọi biển trong kho (kiểm tra bằng `node kiem-kho.mjs`) (số tập, chủ đề, biển, trạng thái). Chạy lại `chia-tap.mjs` chỉ thêm tập mới cho biển mới, không đổi tập cũ.
- `lich-dang.md`: lịch đăng đề xuất, tạo bằng `node lich.mjs`.
- `kich-ban/<số>.json`: lời thoại. Mỗi vế là `[chữ để đọc, chữ hiện trên phụ đề]`; số viết bằng chữ ở phần đọc.
- Giọng này hay đọc "Tiên Phong" thành "Tiền Phong" khi tên đứng cuối câu. Câu "Em là Tiên Phong, ..." đọc đúng nhất.
- `noi-dung/<số>.md`: nội dung đăng.
- `src/`: hình (Remotion). Biển vẽ theo `style.css` của website, biển đầu H tự hiện màu vàng.

## Làm video
```
npm install                                   # lần đầu
node tai-kho.mjs && node chia-tap.mjs         # kho mới nhất, xếp biển mới vào tập mới
node kiem-kho.mjs                             # biển sót, biển trùng, biển đã hết
# tập mới: thêm câu mở đầu vào y-tuong.mjs
node viet.mjs <số...>                         # viết lời thoại và nội dung đăng
node lich.mjs                                 # xếp lại lịch đăng
bash chay-het.sh                              # thu giọng và dựng mọi tập chưa có video, ra out/
/opt/giong/bin/python giong.py --lai "câu"    # thu lại một câu, rồi xoá out/tap-<số>.mp4 và chạy lại
/opt/giong/bin/python nghe-lai.py <số>        # máy nghe lại bản cuối
```
Khi dựng, tập nào có biển đã hết trong kho, lời thiếu biển, số đọc khác số trên biển hoặc câu đọc sai thì bị dừng và báo lỗi.
