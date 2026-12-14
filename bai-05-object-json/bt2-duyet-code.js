const defaultUser = {
  email: "admin@example.com",
  role: "admin",
  profile: { language: "en" },
};
const customer = { ...defaultUser, role: "customer" };
console.log(customer.role);
//copy.profile.language = "vi";
const copy = { ...defaultUser, language: "vi" };
console.log(defaultUser.profile.language);
const sameData = { role: "admin" };
console.log(sameData.role === defaultUser.role);
console.log(`[${defaultUser?.company?.name ?? "Chưa có công ty"}]`);
const user = defaultUser;
console.log(user.email);
