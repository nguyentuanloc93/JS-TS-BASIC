// Lấy class cha từ file nằm cùng thư mục pages/
// Phaỉ dùng import để gọi đường dẫn file khác vào
import { BasePage } from './BasePage.js';

export class LoginPage {
  basePage= new BasePage();

  login(email, password) {
    basePage.open();
    this.page.fill(this.emailLabel, email);
    this.page.fill(this.passwordLabel, password);
    this.page.click(this.loginButtonName);
  }
}

const login= new LoginPage("page");
LoginPage.login("admin@example.com","12345");