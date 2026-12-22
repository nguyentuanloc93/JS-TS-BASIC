// Lấy class cha từ file nằm cùng thư mục pages/
// Phaỉ dùng import để gọi đường dẫn file khác vào
import { BasePage } from "./BasePage.js";

class LoginPage {
  //khởi tạo đối tượng 1 lần, các hàm bên dưới dùng chung
  basePage = new BasePage();

  //Gọi hàm để sử dụng trong 1 class là không được
  //Phải gọi hàm này trong hàm đang khai báo

  login(email, password) {
    this.basePage.open();
    this.basePage.fill("Email", email);
    this.basePage.fill("Password", password);
    this.basePage.click("Login");
  }

  verifyTitle(expectedTitle) {
    const actualTitle = this.basePage.getTitle();
    console.log(actualTitle === expectedTitle ? "Tiêu đề đúng" : "Tiêu đề sai");
  }

  logout() {
    this.basePage.click("Logout");
  }
};

const login = new LoginPage();
login.login("admin@example.com", "12345");
login.verifyTitle("Trang đăng nhập");
login.logout();
