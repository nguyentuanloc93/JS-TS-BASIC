/*Tạo file bt2-cau-hinh.js. Đọc ENV (mặc định dev), dùng switch chọn timeout: dev là 60000, staging là 30000, prod là 15000; 
giá trị khác thì báo không hợp lệ và không rơi vào prod. 
Khai báo const configRetries = 0; và đặt retries mặc định là 2 sao cho giá trị 0 được giữ nguyên. Chạy với ENV=staging phải in ra:

[staging] timeout=30000, retries=0*/

let env = "staging";
const configRetries = 0;
let timeout;
let retries = configRetries ?? 2;

switch (env) {
  case "dev":
    timeout = 60000;
    console.log(`[${env}] timeout=${timeout}, retries=${retries}`);
    break;
  case "staging":
    timeout = 30000;
    console.log(`[${env}] timeout=${timeout}, retries=${retries}`);
    break;
  case "prod":
    timeout = 15000;
    console.log(`[${env}] timeout=${timeout}, retries=${retries}`);
    break;
  default:
    console.log("Môi trường không hợp lệ");
}
