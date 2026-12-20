// Class cha: phần mà trang nào cũng có
class BasePage {
  constructor(path, title) {
    this.url = `https://crm.anhtester.com${path}`;
    this.title = title;
  }

  open() {
    console.log(`Mở trang ${this.url}`);
  }

  getTitle() {
    return this.title;
  }

  getURL(){
    console.log("URL: /authen");
  }
}

// Class con: có mọi thứ của BasePage, thêm phần riêng của trang đăng nhập
class LoginPage extends BasePage {
  constructor() {
    // super(...) gọi constructor của class cha
    super('/admin/authentication', 'Perfex CRM | Anh Tester Demo - Login');
    this.emailLabel = 'Email Address';
  }

  login(email) {
    console.log(`Điền "${email}" vào ô ${this.emailLabel} rồi bấm Login`);
  }

  getURL(){
    //console.log("URL: /login");
    super.getURL();
  }
}

const loginPage = new LoginPage();
loginPage.open();                     // method kế thừa từ BasePage
console.log(loginPage.getTitle());    // method kế thừa từ BasePage
loginPage.login('admin@example.com'); // method riêng của LoginPage
console.log(loginPage);

class CustomerPage extends BasePage{
    constructor(){
        super('/admin/cilent', 'Customer Management');
    }
    addCustomer(customerName){
        console.log("add new customer: "+customerName);
    }
    getURL(){
    console.log("URL: /client");
    
  }
}
const loginPage2= new LoginPage();
console.log(loginPage2.getTitle());
loginPage2.login("admin@c.c");
loginPage2.getURL();

const customerPage= new CustomerPage();
customerPage.addCustomer("Nguyen Van A");
console.log(customerPage.getTitle());
customerPage.getURL();

//kế thừa từ class login nên cũng kế thừa được từ basepage
class TC_login extends LoginPage{
    constructor(){
        super();
    }
    tc01(){
        console.log("chạy TC01. ");
        
    }
}

const tc_login=new TC_login();
console.log(tc_login.getTitle());//của basepage
tc_login.tc01();
tc_login.login(); //của loginpage