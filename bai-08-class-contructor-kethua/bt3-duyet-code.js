class BasePage {
  constructor(path) {
    this.url = `https://crm.anhtester.com${path}`;
  }
  open(){
    console.log(`Mở trang ${this.url}`);
  }
}
class LoginPage extends BasePage {
  constructor(){
    super('/admin/authentication');
    this.emailLabel = 'Email Address';
  }
  login(email) {
    console.log(`Điền "${email}" vào ô ${this.emailLabel}`);
  }
}

function fakeTest2(testFn){
    testFn();
};

fakeTest2( ()=>{
    const loginPage = new LoginPage();
    loginPage.open();
    const email="admin@example.com";
    loginPage.login(email);
    console.log(email.includes('@') ? 'PASS' : 'FAIL');
});