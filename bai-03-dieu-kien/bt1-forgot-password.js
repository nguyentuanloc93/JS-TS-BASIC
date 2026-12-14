const pageTitle = "\n            Forgot Password        ";
const pageTitleTrim = pageTitle.trim();
const pageTitleResult = pageTitleTrim.substring(pageTitleTrim.indexOf("F"));
if (pageTitleResult === "Forgot Password") {
  console.log("PASS");
} else {
  console.log("FAIL");
}

pageTitleResult === "Forgot Password" ? console.log("PASS") : console.log("FAIL");

if (pageTitle === "Forgot Password") {
  console.log("PASS");
} else {
  console.log("FAIL");
}

pageTitle === "Forgot Password" ? console.log("PASS") : console.log("FAIL");
