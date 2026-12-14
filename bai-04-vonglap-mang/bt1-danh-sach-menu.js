const menu = ["  Dashboard", "Customers ", "", " Projects  ", "Tasks\n"];
let menuNoNull = menu.filter((s) => s.includes(" ")||s.includes("s"));
let menuResult = menuNoNull.map((s) => s.trim());
if (menuResult.find((s) => s.includes("Projects"))) {
  console.log("Mảng có chứa text 'Projects'");
} else {
  console.log("Mảng không chứa text 'Projects'");
}
for (let index = 0; index < menuResult.length; index++) {
  console.log(`Phần tử thứ ${index + 1}: ${menuResult[index]}`);
}
