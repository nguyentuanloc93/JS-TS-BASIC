/*Tạo file bt1-forgot-password.js. Chuỗi thô lấy từ tiêu đề trang là '\n            Forgot Password        '. 
Làm sạch chuỗi, so với Forgot Password bằng if...else: đúng in PASS, sai in FAIL kèm giá trị mong đợi và thực tế. 
Viết thêm một dòng chọn chữ PASS/FAIL bằng toán tử 3 ngôi. Bỏ thử trim() để thấy nhánh FAIL.*/

const pageTitle = "\n            Forgot Password        ";
const pageTitleTrim = pageTitle.trim();
const pageTitleResult = pageTitleTrim.substring(pageTitleTrim.indexOf("F"));
if (pageTitleResult === "Forgot Password") {
  console.log("PASS");
} else {
  console.log("FAIL");
}

pageTitleResult === "Forgot Password" ? console.log("PASS") : console.log("FAIL");

if (pageTitle === "Forgot Password") {
  console.log("PASS");
} else {
  console.log("FAIL");
}

pageTitle === "Forgot Password" ? console.log("PASS") : console.log("FAIL");
