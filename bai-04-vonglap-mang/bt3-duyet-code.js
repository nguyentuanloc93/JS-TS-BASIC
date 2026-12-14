const statusCodes = [200, 404, 200, 500];
let failCount = 0;

for (let i = 0; i < statusCodes.length; i++) {
  if (statusCodes[i] !== 200) {
    failCount++;
  }
}
console.log(`FAIL: ${failCount}`);

statusCodes.forEach((statusCode,i) => {
  console.log(`Request ${i + 1}: ${statusCode}`);
});

let firstError;
if (firstError === statusCodes.find((code) => code >= 600)){
    console.log("TypeError: Cannot read properties of undefined (reading 'toString')");
}

