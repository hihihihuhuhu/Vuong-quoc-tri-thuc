/* DỮ LIỆU LỚP: danh sách, mã PIN và lịch sử làm bài.
   - pin: 6 chữ số. Để "" thì người đó tự tạo PIN ở lần đăng nhập đầu tiên.
   - id: không đổi sau khi đã có lịch sử (đổi name thì được).
   - history: cô giáo bấm "Tải file dữ liệu" ở Góc giáo viên rồi chép đè file này. */
window.DU_LIEU = {
  "users": [
    {"id": "tonhi",  "name": "ToNhi", "role": "teacher", "pin": "246810"},
    {"id": "anh",    "name": "Anh",   "role": "student", "pin": "111222"},
    {"id": "bo",     "name": "Bo",    "role": "student", "pin": "333444"},
    {"id": "cuong",  "name": "Cường", "role": "student", "pin": ""},
    {"id": "duyen",  "name": "Duyên", "role": "student", "pin": ""},
    {"id": "giang",  "name": "Giang", "role": "student", "pin": ""}
  ],
  "history": []
};
