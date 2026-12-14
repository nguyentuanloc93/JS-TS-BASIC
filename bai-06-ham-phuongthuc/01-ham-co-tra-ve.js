const globalTotal="1000";
function getCustomerTotal(){
    const totalCustomer="223";
    return totalCustomer;
}

console.log("Tong so luong khach hang: " + getCustomerTotal());
console.log("Tong so luong khach hang: " + globalTotal);
const totalCustomer=getCustomerTotal();
console.log("So sanh: " + (totalCustomer === "223"?"Pass":"Fail"));

//hàm có trả về sẽ là trung gian tính toán cho 1 hàm khác
//Hàm không trả về sẽ là chạy trực tiếp
function verifyTotalCustomer(){
    //login crm
    //get total customer from UI
    const total= getCustomerTotal();
    //so sanh gia tri mong muon
    console.log("So sanh "+ (totalCustomer === "223"?"Pass":"Fail"));
}

verifyTotalCustomer();

function verifyTotalCustomerOnDashboarch(){
    //login crm
    //Di den trang dashboard
    //Di den trang customer
    //get total customer from UI
    const total= getCustomerTotal();
    //Di den trang dashboard
    //Get total customer from dashboard page
    
    //so sanh gia tri mong muon
    console.log("So sanh "+ (totalCustomer === "223"?"Pass":"Fail"));
}