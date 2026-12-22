//cho phép tối đa 5 lần, giả lập tới lần thứ 4 mới PASS

const loginUrl = "https://crm.anhtester.com/admin/authentication";
let maxAttempts = 5;
let attempt = 1;
let isPageOpened = false;

//Cách 1: While
// while (attempt <= maxAttempts) {
//   if (attempt === 4) {
//     isPageOpened = true;
//     console.log(`Lần ${attempt}: ${isPageOpened === true ? "Pass" : "Fail"}`);
//     break;
//   }
//   console.log(`Lần ${attempt}: ${isPageOpened === true ? "Pass" : "Fail"}`);
//   attempt++;
// }

//Cách 2: For
for (attempt; attempt <= maxAttempts; attempt++) {
  if (attempt !== 4) {
    isPageOpened = false;
    console.log(`Lần ${attempt}: ${isPageOpened === true ? "Pass" : "Fail"}`);
  }else{
    isPageOpened = true;
    console.log(`Lần ${attempt}: ${isPageOpened === true ? "Pass" : "Fail"}`);
    break;
  }
}
