// Giỏ đi chợ: nhiều món nằm trong một biến
const basket = ['rau cải', 'cà chua', 'trứng'];

console.log(basket.length);              // số món trong giỏ
console.log(basket[0]);                  // món đầu tiên: chỉ số 0
console.log(basket[basket.length - 1]);  // món cuối cùng
console.log(basket[3]);                  // chỉ số không tồn tại

basket.push('hành lá');                  // thêm vào cuối giỏ
console.log(basket);
basket.slice(1,1) //xoá phần tử từ index và số lượng phần tử muốn

const removed = basket.pop();            // lấy món cuối ra khỏi giỏ
console.log(removed);
console.log(basket);

// Danh sách email dùng để thử form đăng nhập Admin của CRM demo
const testEmails = ['admin@example.com', 'pm@example.com'];
testEmails.push('customer@example.com');

console.log(`Có ${testEmails.length} email test`);

// i chạy từ 0 tới length - 1: đúng bằng các chỉ số của mảng
for (let i = 0; i < testEmails.length; i++) {
  console.log(`${i}: ${testEmails[i]}`);
}