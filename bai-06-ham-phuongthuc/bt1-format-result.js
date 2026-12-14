/*Tạo file bt1-format-result.js. 
Viết arrow function formatResult({ name, status, durationMs = 0 }) trả về một chuỗi, 
và hàm printAll(list, formatter) in kết quả của formatter cho từng phần tử. 
Gọi printAll(results, formatResult) với mảng 3 kết quả test, kết quả thứ ba không có durationMs*/

//Danh sách mảng dữ liệu
const items = [
  { name: "Mở trang đăng nhập Admin", status: "PASS", durationMs: "1250 ms" },
  { name: "Đăng nhập sai mật khẩu", status: "FAIL", durationMs: "980 ms" },
  { name: "Mở trang đăng nhập Customer", status: "PASS" },
];

//Viết arrow function formatResult({ name, status, durationMs = 0 }) trả về một chuỗi
const formatResult = ({ name, status, durationMs = "0 ms" }) => {
  return `${status} | ${name} | ${durationMs}`;
};

//hàm printAll(list, formatter) in kết quả của formatter cho từng phần tử.
function printAll(list, formatter) {
  for (const item of list) {
    console.log(formatter(item));
  }
}

//Gọi printAll(results, formatResult) với mảng 3 kết quả test, kết quả thứ ba không có durationMs
printAll(items, formatResult);
