/*Tạo file bt1-forgot-password.js. Trang quên mật khẩu của CRM demo có đường dẫn /admin/authentication/forgot_password. Giá trị thật lấy từ trang:

Tiêu đề tab: Perfex CRM | Anh Tester Demo - Login
Chuỗi thô của tiêu đề trên trang: '\n            Forgot Password        '
Chuỗi thô của nút: '\n                    Confirm                '
Hãy: ghép URL đầy đủ từ baseUrl; làm sạch hai chuỗi thô và in ra kèm length trước và sau; kiểm tra tiêu đề trên trang bằng ===; kiểm tra tiêu đề tab có chứa chữ Forgot không. 
Trả lời: kết quả cuối cho bạn biết điều gì về việc chỉ dùng tiêu đề tab để nhận ra trang?*/

const url = "/admin/authentication/forgot_password";
const baseUrl = "https://crm.anhtester.com";
console.log(`Link full: ${baseUrl}${url}`);

const tabTitle = "Perfex CRM | Anh Tester Demo - Login";

let pageTitle = "\n            Forgot Password        ";
let pageTitleTrim = pageTitle.trim();
let pageTitleResult = pageTitleTrim.substring(pageTitleTrim.indexOf("F"));
console.log("Độ dài title ban đầu: " + pageTitleResult.length);
console.log(`Tiêu đề trên trang: ${pageTitleResult}`);
console.log("Độ dài title cuối cùng: " + pageTitleResult.length);

let buttonTitle = "\n                    Confirm                ";
let buttonTrim = buttonTitle.trim();
let buttonResult = buttonTrim.substring(buttonTrim.indexOf("C"));
console.log("Độ dài button ban đầu: " + buttonTitle.length);
console.log(`Làm sạch button: ${buttonResult}`);
console.log("Độ dài button cuối cùng: " + buttonResult.length);

let isForgot = tabTitle.includes("Forgot");
console.log(isForgot);

if (isForgot === false) {
    console.log("Không nhận ra trang forgot password");
} else {
    console.log("Đây là trang forgot password");
}






