function loginCRM(email,password){

    console.log("login CRM");
    console.log("Input email: "+email);
    console.log("Input pass: "+password);
}

loginCRM("admin@admin.co","12345");

function tinhLaiSuat(tienGui,laiSuat,thoiGian){
    const tienLai=tienGui*(laiSuat/100)*thoiGian;
    return tienLai;
}

const tienLaiCuoi=tinhLaiSuat(10000000,0.8,12)
console.log("tien lai: "+tienLaiCuoi);
