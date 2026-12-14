const mauDen = "vang";

// if (mauDen === "xanh") {
//   console.log("Go");
// } else {
//   console.log("Stop");
// }

if (mauDen === "xanh") {
  console.log("Go");
} else if (mauDen === "do") {
  console.log("Stop");
} else if (mauDen === "vang") {
  console.log("Slow");
} else {
  console.log("Slow down");
}

// let diemTB = 8;
// if (diemTB >= 8) {
//   console.log("Gioi");
// } else if (diemTB >= 7 && diemTB < 8) {
//   console.log("Kha");
// } else {
//   console.log("TB");
// }

const headerText = "Login";
if (headerText === "Login") {
  console.log("Welcome to login page"); //passes
} else {
  console.log("This isn't the login page"); //failed
}

const gioiTinh = "Nam";
if (!(gioiTinh === "Nu")) {
  console.log("===> NVQS");
}
