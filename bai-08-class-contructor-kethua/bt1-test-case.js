/*Tạo file bt1-test-case.js: class TestCase có thuộc tính id, title, status (mặc định not-run), method markPassed(), markFailed() đổi status 
và method summary() trả về chuỗi dạng [passed] TC01 - Mở trang đăng nhập. 
Tạo 3 object, đánh dấu 2 passed, 1 failed, in summary() của từng object bằng for...of*/
//Tạo class
class TestCase{
    status="not-run";
    constructor(id,title,status="not-run"){
        this.id=id;
        this.status=status;
        this.title=title;
    }
    markPassed(){
        this.status="Pass";
    }
    markFailed(){
        this.status="Failed";
    }
    summary(){
        console.log(`[${this.status}] ${this.id} - ${this.title}`);
    }
}

//Tạo 3 object
const tc1=new TestCase("TC1","Mở trang đăng nhập");
const tc2=new TestCase("TC2","Mở trang đăng kí");
const tc3=new TestCase("TC3", "Mở trang chính");

//Từng obj gọi đến các method kết quả
tc1.markPassed();
tc2.markPassed();
tc3.markFailed();

//Gom cùng vào 1 mảng
const testcases=[tc1, tc2, tc3];

//Vòng lặp để in ra kết quả
for (const tc of testcases) {
    tc.summary();
}