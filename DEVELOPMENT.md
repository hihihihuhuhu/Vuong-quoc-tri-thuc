# Vương quốc Tri thức – Tài liệu phát triển

Trang web học tập dạng trò chơi cho học sinh **lớp 4**, do cô giáo Tố Nhi xây dựng, với nhân vật đồng hành là **Rồng Bibi** (BIBI: Brave, Inquisitive, Bright, Imaginative).

- Repository: <https://github.com/hihihihuhuhu/Vuong-quoc-tri-thuc>, nhánh `main`
- Ngôn ngữ giao diện: tiếng Việt
- Phiên bản: tiêu đề trang ghi **V5.2**, thư mục dự án ghi **V6.0** (cần thống nhất)
- Tài liệu lập ngày 20/12/2026, dựa trên việc đọc mã nguồn

---

## 1. Yêu cầu

Ký hiệu nguồn:
- **[Y]**: yêu cầu đã được nêu trực tiếp.
- **[M]**: suy ra từ mã nguồn và nội dung trang hiện tại, cần chủ dự án xác nhận.

### 1.1. Mục tiêu và nội dung

| # | Yêu cầu | Nguồn |
|---|---|---|
| R1 | Giúp học sinh lớp 4 yêu thích và vận dụng kiến thức 5 môn: Toán, Tiếng Việt, Khoa học, Lịch sử và Địa lí, Công nghệ | [M] |
| R2 | Bám khung kế hoạch giáo dục 35 tuần: học kì I tuần 1–18, học kì II tuần 19–35 | [M] |
| R3 | Khuyến khích tiến bộ so với chính mình, không đề cao việc về đích nhanh nhất | [M] |
| R4 | Mỗi nhiệm vụ có gợi ý và lời giải; câu sai được lưu lại để luyện tiếp | [M] |
| R5 | Nội dung chưa đối chiếu SGK phải được ghi rõ là chưa đối chiếu hoặc chưa phát hành | [M] |
| R6 | Có đề ôn thi cuối học kì I cho Toán và Tiếng Việt, xem trên web và in ra giấy được | [M] |

### 1.2. Giao diện và trải nghiệm

| # | Yêu cầu | Nguồn |
|---|---|---|
| U1 | Ô đáp án dùng **nền trắng, chữ đen**, không dùng hình nền, để chữ nổi bật | [Y] |
| U2 | Phong cách phiêu lưu nhiều màu sắc, có bản đồ hành trình, linh vật động, phần thưởng | [M] |
| U3 | Dùng được trên điện thoại (các mốc 700px, 600px, 520px) và máy tính | [M] |
| U4 | Tôn trọng thiết lập giảm chuyển động (`prefers-reduced-motion`) | [M] |
| U5 | Nhạc nền và hiệu ứng âm thanh bật/tắt được, chỉnh được âm lượng | [M] |
| U6 | Phiếu ôn tập và đề thi in được | [M] |
| U7 | Chơi được không cần tài khoản; tài khoản chỉ dùng cho lớp học và bảng vàng | [M] |
| U8 | Đối tượng là học sinh tiểu học; phong cách chủ đạo là **hoạt hình dễ thương**, lấy cảm hứng từ các cuộc thi online cho học sinh (xem mục 9) | [Y] |

### 1.3. Quy trình làm việc

| # | Yêu cầu | Nguồn |
|---|---|---|
| Q1 | Mã nguồn được lưu trên GitHub repository nêu trên | [Y] |
| Q2 | Sau mỗi lần cập nhật trang web, thay đổi được commit và push lên `main` | [Y] |

---

## 2. Công nghệ

- HTML, CSS, JavaScript thuần. Không có framework, không có bước build, không có `package.json`.
- Thư viện và dịch vụ ngoài (cần mạng):
  - `@supabase/supabase-js@2` từ jsDelivr: đăng nhập, lớp học, bảng vàng.
  - Google Fonts: Baloo 2 (tiêu đề) và Nunito (nội dung).
- Lưu trên thiết bị (`localStorage`):
  - `kingdom-v2`: sao, số chặng hoàn thành, biệt danh, câu sai theo tuần.
  - `bibiAudio57`: thiết lập âm thanh.

**Chạy thử:** mở `index.html` bằng trình duyệt. Nếu đăng nhập Supabase không hoạt động khi mở trực tiếp từ file, chạy qua một web server tĩnh, ví dụ `python -m http.server`.

---

## 3. Cấu trúc thư mục

```
index.html      Toàn bộ ứng dụng (khoảng 4,5 MB, phần lớn là ảnh base64)
art6/           Ảnh .webp: sprite hoạt hình của Bibi và hình giao diện
exams/          40 đề ôn tập: toan11–toan30.html, tv11–tv30.html
```

### Bố cục `index.html`

File được ghép thêm nhiều lớp qua các phiên bản. Theo thứ tự:

| Khối | Nội dung |
|---|---|
| `<style>` đầu | Giao diện nền và chủ đề phiêu lưu |
| `<style>` `route56` | Bản đồ hành trình |
| `<script>` chính | Dữ liệu `D`, `Q`, `BANK`, `TITLES59`, `NOTES59`; các màn hình; Supabase; ảnh `ART` |
| `<script>` `EXAMS` | Menu ôn thi |
| `<script>` `route56` | Vẽ đường đi và vị trí Bibi trên bản đồ |
| `audio57` | Âm thanh và pháo sao |
| `bibi6` | Sprite động từ `art6/`, thanh tiến độ, kiểu ô đáp án `.choice` |
| `look-*` (cuối file) | Ba kiểu hộp câu trả lời, chọn ngẫu nhiên theo câu |

**Lưu ý khi sửa code:**
- Nhiều hàm (`home`, `task`, `judge`, `advance`, `week`…) bị **bọc hoặc ghi đè nhiều lần** ở các khối phía sau. Hãy tìm tất cả chỗ gán trước khi sửa một hàm.
- CSS ở khối sau đè khối trước, có dùng `!important`. Khi một style không ăn, kiểm tra khối `bibi6` ở cuối file.
- Không nên mở hoặc định dạng lại toàn bộ file bằng công cụ tự động, vì các chuỗi base64 rất dài.

---

## 4. Chức năng

| Mục menu | Hàm | Mô tả |
|---|---|---|
| Trang chủ | `home()` | Giới thiệu Bibi, chọn 3 vùng đất, nút ôn học kì |
| Đấu trường | `pick('game')` | Chọn môn, sau đó chọn tuần |
| Kho báu | `treasure()` | Huy hiệu mở khoá ở 0, 10, 30, 60, 100 sao |
| Sổ tay | `studyPick()` | Kiến thức cần nhớ theo môn và tuần |
| Bảng vàng | `ranking()` | Xếp hạng theo số câu khác nhau trả lời đúng (xem mục 10) |
| Hồ sơ | `profile()` | Đặt biệt danh, lưu trên thiết bị |
| Giáo viên | `teacher()` | Chỉ cô giáo: bảng tổng hợp, lịch sử đúng/sai, đặt lại PIN, tải file dữ liệu |
| Tài khoản | `account()` | Chọn tên trong danh sách, nhập PIN 6 số; chưa có PIN thì tạo mới |
| Ôn thi | `examMenu()` | Danh sách đề Toán và Tiếng Việt, đề 11–30 |

**Luồng chơi chính:** Toán → chọn tuần → Bắt đầu hành trình → trả lời từng nhiệm vụ → xem lời giải → hoàn thành, ôn lại câu sai.

**Dạng câu hỏi:** trắc nghiệm, nhập số, chọn điểm trên lưới, sắp xếp số.

---

## 5. Dữ liệu học liệu

| Biến | Nội dung | Phạm vi hiện có |
|---|---|---|
| `D` | Khung bài học theo tuần | 5 môn × 35 tuần |
| `BANK` | Câu hỏi hành trình | **Chỉ môn Toán, tuần 15–35** (205 câu) |
| `NOTES59` | Sổ tay Toán | Tuần 19–35 |
| `vnotes()` | Sổ tay Toán viết trực tiếp trong code | Tuần 15–18 |
| `Q` | Câu hỏi của bản cũ cho 5 môn | Tuần 15–16, hiện không còn đường vào |
| `EXAMS` | Đề ôn thi | Toán và Tiếng Việt, đề 11–30 |

Cấu trúc một câu trong `BANK`:

| Khoá | Ý nghĩa |
|---|---|
| `c` | Tên chặng |
| `t` | Câu hỏi |
| `o` | Danh sách phương án, hoặc `null` |
| `a` | Đáp án: chỉ số phương án (tính từ 0), số cần nhập, hoặc `"grid"`, `"vertex"`, `"order"` |
| `h` | Gợi ý |
| `e` | Lời giải |
| `l` | Mức độ 1–3 |
| `v` | Hình minh hoạ: `rails`, `para`, `diamond`, `shapes`, `grid`, `vertex`, `order` hoặc rỗng |
| `p` | Trang SGK, rỗng nếu là bài tự biên soạn |

Đáp án của các dạng `grid`, `vertex`, `order` được viết cứng trong hàm `judge()`. Thêm câu mới thuộc ba dạng này thì phải sửa cả hàm.

---

## 6. Backend (Supabase)

URL và publishable key nằm trong biến `cfg` ở `index.html`. Mã SQL và cấu hình máy chủ **không có trong repository**.

Các đối tượng mà ứng dụng gọi đến:

| Loại | Tên |
|---|---|
| Bảng | `classes`, `members`, `results`, `adjustments` |
| RPC | `join_class`, `leaderboard`, `submit_answer` |
| Auth | Đăng nhập ẩn danh (học sinh), email và mật khẩu (giáo viên) |

**Bảo mật:**
- Publishable key được phép công khai, nhưng repository đang công khai nên dữ liệu chỉ được bảo vệ bằng **Row Level Security**. Cần kiểm tra RLS đã bật cho cả bốn bảng và ba hàm RPC.
- Không đưa `service_role` key vào repository.
- Người dùng là trẻ em: chỉ thu biệt danh, không thu thông tin cá nhân.

---

### Đăng nhập và lịch sử làm bài (từ 20/12/2026, thay cho Supabase ở trên)

- `du-lieu-lop.js`: danh sách lớp, PIN, lịch sử cố định. `accounts.js`: đăng nhập, ghi lịch sử, bảng vàng, Góc giáo viên. Code Supabase trong `index.html` không còn được dùng.
- Dữ liệu phát sinh nằm trong `localStorage` (`vqtt-pins`, `vqtt-history`, `kingdom-v2:<id>`), **chỉ có trên máy đó**. Muốn lưu vào code: Góc giáo viên → Tải file dữ liệu → chép đè `du-lieu-lop.js`.
- Lịch sử chỉ ghi câu hỏi hành trình (Toán, `BANK`) theo số thứ tự câu, nên không đổi thứ tự câu cũ.
- PIN nằm trong mã nguồn công khai và được kiểm tra trên trình duyệt, nên chỉ ngăn chọn nhầm tên, không phải bảo mật thật.

---

## 7. Vấn đề đã biết và việc nên làm

Phát hiện qua đọc mã, chưa kiểm thử trên trình duyệt.

**Nội dung – nên sửa trước**
1. Toán tuần 30 có câu `1/4 − 2/4 = -1/4`. Kết quả âm nằm ngoài chương trình lớp 4.
2. Toán tuần 19, câu `7 × 9 = 9 × ?` có lời giải bị cụt: "chất giao hoán." (đúng là "Tính chất giao hoán.").
3. Câu hỏi từ tuần 17 trở đi không ghi trang SGK (trang web hiển thị là bài tự biên soạn); cần đối chiếu trước khi dùng chính thức.

**Chức năng**

4. Nút "Ôn học kì" ở trang chủ (`exams()`) báo "Chưa có bộ đề kiểm tra hoàn chỉnh", trong khi mục "Ôn thi" (`examMenu()`) đã có 40 đề.
5. Chỉ kết quả Toán tuần 15–16 được gửi lên máy chủ (`sendResult`), nên bảng vàng không tính các tuần khác.
6. Bốn môn còn lại chỉ hiển thị khung bài học, chưa có trò chơi.
7. `setup()` và `configSave()` không được dùng: cấu hình lưu vào `v4config` không được đọc lại.

**Bảo trì**

8. Tách `index.html` thành các file CSS, JS, dữ liệu JSON và ảnh riêng để dễ sửa và tải nhanh hơn.
9. Gộp các hàm bị ghi đè nhiều lớp và xoá mã cũ (`Q`, `start`, `matchStart`, `sheet`).
10. Thống nhất số phiên bản.

---

## 8. Quy trình cập nhật

**Triển khai trên Cloudflare:** trang là HTML tĩnh, không cần lệnh build; thư mục xuất bản là thư mục gốc. Mọi file trong đó, kể cả file `.md` này, đều có thể được truy cập công khai.

1. Sửa file trong thư mục dự án.
2. Mở `index.html`, thử trên cả khổ điện thoại và máy tính.
3. Kiểm tra: chọn tuần, trả lời đúng và sai, hoàn thành một hành trình, mở một đề thi.
4. Đưa lên GitHub:
   ```
   git add -A
   git commit -m "Mô tả thay đổi"
   git push origin main
   ```

---

## 9. Hướng dẫn phong cách

**Người dùng:** học sinh tiểu học (hiện tại là lớp 4).
**Phong cách:** hoạt hình dễ thương, vui như một cuộc thi online, nhưng chữ câu hỏi và đáp án luôn dễ đọc.

### 9.1. Nguyên tắc

1. **Đọc được trước, trang trí sau.** Vùng chứa chữ có nền trắng, chữ đen; hình vẽ và hoạ tiết chỉ nằm ở viền, góc hoặc huy hiệu.
2. **Bo tròn và nổi khối.** Góc bo lớn, viền dày, bóng đáy giống nút bấm thật.
3. **Màu tươi, có vai trò rõ.** Mỗi đáp án một màu viền; xanh lá chỉ "đúng", đỏ hồng chỉ "sai".
4. **Không chỉ dựa vào màu.** Kết quả đúng/sai có thêm biểu tượng ✓ / ✗.
5. **Dễ chạm.** Nút cao tối thiểu 64px, chữ từ 18px trở lên, cách nhau ít nhất 12px.
6. **Chuyển động ngắn và nhẹ.** Phản hồi khi rê chuột, khi bấm; tắt hết khi người dùng bật `prefers-reduced-motion`.

### 9.2. Màu và chữ

| Vai trò | Màu viền | Bóng đáy |
|---|---|---|
| Đáp án 1 (tím) | `#8c56ca` | `#7744ac` |
| Đáp án 2 (xanh lá) | `#70a744` | `#548c35` |
| Đáp án 3 (xanh dương) | `#5599d4` | `#3979b3` |
| Đúng | `#3d8b29` | nền `#b3ec87` |
| Sai | `#bb6251` | nền `#ffd0c5` |
| Điểm nhấn vàng | `#ffd46c` | – |

Chữ: **Nunito** đậm cho đáp án, **Baloo 2** cho tiêu đề.

### 9.3. Hộp câu trả lời (đã áp dụng)

Mỗi câu hỏi nhận ngẫu nhiên một trong ba phương án, không trùng phương án của câu liền trước. Code nằm ở khối `<style>`/`<script>` cuối `index.html` (lớp `look-a`, `look-b`, `look-c` trên `#work`). Áp dụng cho ô trắc nghiệm và ô nhập số; lưới điểm và nút sắp xếp số giữ kiểu cũ.

Huy hiệu đầu ô dùng **hình con vật**, không dùng chữ A/B/C hay số 1/2/3, vì nhiều câu có đáp án là chính chữ cái hoặc con số.

| Phương án | Mô tả |
|---|---|
| A. Kẹo dẻo | Viền dày theo màu, bóng đáy 3D, huy hiệu tròn hình con vật, bấm thì lún xuống |
| B. Bong bóng thoại | Bo tròn hình viên thuốc, có đuôi bong bóng, viền đôi |
| C. Nhãn dán | Viền trắng dày, hơi nghiêng như sticker, có ngôi sao ở góc |

### 9.4. Trang chọn tuần (đã áp dụng)

Áp dụng cho Sổ tay và Bản đồ tuần học: khung bo tròn nhiều lớp, tiêu đề dạng biển tên, mỗi ô tuần một màu (6 màu luân phiên) kèm huy hiệu con vật. Chữ "Tuần" luôn nằm trên một dòng, số tuần ở dòng dưới. Điện thoại hiển thị 4 cột.
