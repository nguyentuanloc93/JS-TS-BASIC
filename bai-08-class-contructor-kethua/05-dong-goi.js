class TestAccount {
  // Field riêng: tên bắt đầu bằng #, phải khai báo ở đầu class
  #password="123456";
  email;
  url;

  constructor(email, url) {
    this.email = email;
    this.#password = this.#password ?? "1234567";
    this.url=url;
  }

  // Bên ngoài chỉ hỏi được "đã có mật khẩu chưa", không đọc được giá trị
  hasPassword(checkemail) {
    console.log(this.#password);
    console.log(checkemail);
    return this.#password !== checkemail;
  }
}

const account = new TestAccount('admin@example.com',"https//admin.com");

console.log(account);
console.log(account.hasPassword("1234567"));
console.log(account.password);
console.log(account.email);
console.log(account.url);