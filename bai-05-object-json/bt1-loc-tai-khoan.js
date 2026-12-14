const fs=require('node:fs');

//Đường dẫn tính từ thư mục project, nơi bạn gõ lệnh node
const jsonText=fs.readFileSync("bai-05-object-json/data/users.json","utf-8");
const users=JSON.parse(jsonText);

const activeUsers=users.filter(user => user.isActive === true);

for(const index of activeUsers){
   console.log(`${index.role} -> ${index.email}`);
}
