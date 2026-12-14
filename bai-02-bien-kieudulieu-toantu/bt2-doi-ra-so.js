let chuoi1="  $2,400.00 ";
let chuoi2="3.600.000 ₫";
let chuoi3="Showing 1 to 25 of 137 entries";

let chuoi1Result=Number(chuoi1.trim().slice(chuoi1.indexOf("$")-1,chuoi1.indexOf(".")-2).replaceAll(",",""));
console.log(chuoi1Result + " " + typeof chuoi1Result);

let chuoi2Result=Number(chuoi2.slice(chuoi2.indexOf("3"),chuoi2.indexOf("đ")).trim().replaceAll(".",""));
console.log(chuoi2Result + " " + typeof chuoi2Result);

let chuoi3Result=Number(chuoi3.split(" ",6)[5]);
console.log(chuoi3Result + " " + typeof chuoi3Result);




