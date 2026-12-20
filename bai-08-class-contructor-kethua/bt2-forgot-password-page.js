/*Thêm class ForgotPasswordPage extends BasePage với đường dẫn /admin/authentication/forgot_password và method requestReset(email) điền ô Email Address rồi bấm nút Confirm. 
Thêm một fakeTest gọi class mới. Không sửa BasePage*/

// ===== 1. Class cha: phần mà trang nào cũng có =====
class BasePage {
  constructor(path) {
    this.url = `https://crm.anhtester.com${path}`;
  }

  open() {
    console.log(`  Mở trang ${this.url}`);
  }
}

// ===== 2. Class trang đăng nhập: gom tên các ô và thao tác của MỘT trang =====
class LoginPage extends BasePage {
  constructor() {
    super('/admin/authentication');
    this.emailLabel = 'Email Address';
    this.passwordLabel = 'Password';
    this.loginButtonName = 'Login';
  }

  login(email) {
    console.log(`  Điền "${email}" vào ô ${this.emailLabel}`);
    console.log(`  Điền mật khẩu vào ô ${this.passwordLabel}`);
    console.log(`  Bấm nút ${this.loginButtonName}`);
  }
}

// ===== 3. Hàm chạy test giả: in tên test rồi gọi callback =====
function fakeTest(name, testFn) {
  console.log(`▶ ${name}`);
  testFn();
}

// ===== 4. Test: chỉ gọi method của class trang =====
fakeTest('Mở trang đăng nhập Admin', () => {
  const loginPage = new LoginPage();
  loginPage.open();
});

fakeTest('Đăng nhập bằng tài khoản Admin', () => {
  const loginPage = new LoginPage();
  loginPage.open();
  loginPage.login('admin@example.com');
});

//Thêm class
class ForgotPasswordPage extends BasePage{
    constructor(emailForgetLabel,confirmButton){
        super("/admin/authentication/forgot_password");
        this.emailForgetLabel=emailForgetLabel;
        this.confirmButton=confirmButton;
    }
    requestReset(email){
        console.log(` Điền "${email}" vào ô ${this.emailForgetLabel}`);
        console.log(` Bấm button ${this.confirmButton}`);
    }
}
//Không callback()
/*function fakeTest(name) {
  console.log(`▶ ${name}`);
}

fakeTest('Mở trang đăng nhập Admin');

const loginPage = new LoginPage();
loginPage.open();*/

//Thêm function fakeTest gọi class ForgotPasswordPage
//testFn chính là callback => Dễ dàng tổ chức và quản lý nhiều Test Case
function fakeTest1(name,testFn1){
    console.log(`▶ ${name}`);
    testFn1();
}
//gọi hame fakeTest1 để in ra kết quả.
fakeTest1("Truy cập trang Quên mật khẩu", () =>{
    const forgotPasswordPage= new ForgotPasswordPage("Email Address", "Confirm");
    forgotPasswordPage.open();
    forgotPasswordPage.requestReset("email1@email.co");
}
);