const adminUser = {
  email: "admin@example.com",
  role: "admin",
  tempNote: "ghi chú tạm",
};

adminUser.role = "project-manager"; // sửa thuộc tính đã có
adminUser.isActive = true; // thêm thuộc tính mới
delete adminUser.tempNote; // xoá thuộc tính
console.log(adminUser);

let adminEmail=undefined;
let testUser = {
  email: adminEmail ?? "admin1@a.con",
  password: "12345",
  role: "user",
  status: "active",
};

testUser.status = "inactive"; //sua thuoc tinh san co
console.log(testUser);
console.log(testUser['email']); //in ra giá trị thuộc tính
console.log(testUser.email);

for (let index of Object.keys(testUser)) {
    console.log(index + " : " +testUser[index]);   
}

