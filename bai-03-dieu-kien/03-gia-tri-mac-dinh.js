let base_Url=""; //undefined,null,0,"" =>false

const baseUrl=base_Url ?? "https://google.com";
console.log(`${baseUrl}`);

const baseUrl1=base_Url || "https://google.com.vn";
console.log(`${baseUrl1}`);