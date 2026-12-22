/*Thêm class ForgotPasswordPage extends BasePage với đường dẫn /admin/authentication/forgot_password và method requestReset(email) điền ô Email Address rồi bấm nút Confirm. 
Thêm một fakeTest gọi class mới. Không sửa BasePage*/
class BasePage {
  constructor(path) {
    this.url = `https://crm.anhtester.com${path}`;
  }

  open() {
    console.log(`  Mở trang ${this.url}`);
  }

  fakeTest(name, testFn) {
    console.log(`▶ ${name}`);
    testFn();
  }
}

//Thêm class
class ForgotPasswordPage extends BasePage {
  constructor(emailForgetLabel, confirmButton) {
    super("/admin/authentication/forgot_password");
    this.emailForgetLabel = emailForgetLabel;
    this.confirmButton = confirmButton;
  }
  requestReset(email) {
    console.log(` Điền "${email}" vào ô ${this.emailForgetLabel}`);
    console.log(` Bấm button ${this.confirmButton}`);
  }

  fakeTest(name, testFn) {
    console.log(`▶ ${name}`);
    testFn();
  }
}
const forgotPasswordPage = new ForgotPasswordPage();
forgotPasswordPage.fakeTest("Truy cập trang Quên mật khẩu", () => {
  const forgotPasswordPage = new ForgotPasswordPage("Email Address", "Confirm");
  forgotPasswordPage.open();
  forgotPasswordPage.requestReset("email1@email.co");
});
