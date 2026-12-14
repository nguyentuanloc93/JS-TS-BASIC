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






