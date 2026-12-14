// Tài khoản test có 3 cấp: adminUser -> profile -> address
const adminUser = {
  email: "admin@example.com",
  role: "admin",
  profile: {
    displayName: "Admin Anh Tester",
    language: "en",
    address: {
      city: "Hà Nội",
      country: "Việt Nam",
    },
  },
};
//Truy cấp giá trị thuộc tính trong object nhiều cấp
console.log(adminUser.profile.displayName); // cấp 2
console.log(adminUser.profile.address.city); // cấp 3
//Cập nhật giá trị trong object nhiều cấp
adminUser.profile.address.city="HCM";
console.log(adminUser.profile.address.city);
console.log(adminUser);

