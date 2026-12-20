// Bản thiết kế: viết MỘT lần
//Đại diên cho nhóm chức năng, xử lý chung (ví dụ như xử lý cho APi)
class Nha {
  constructor(chuNha, soPhong) {
    this.chuNha = chuNha;
    this.soPhong = soPhong;
  }

  moTa() {
    console.log(`Nhà của ${this.chuNha} có ${this.soPhong} phòng`);
  }
}

// Căn nhà thật: xây NHIỀU lần từ cùng một bản thiết kế
const nhaAn = new Nha("An", 3);
const nhaBinh = new Nha("Bình", 5);

nhaAn.moTa();
nhaBinh.moTa();
console.log(nhaAn);

class nhaCap4 {
  nhaVeSinh() {}
  soPhong() {}
  dienTich() {}
}

class Car {
  mauSac() {}
  thuongHieu() {}
}

class webUI {
  clickElement(locator) {
    //xử lý click vào 1 element với locator chỉ định
  }
  fill(locator, text) {
    //Xử lí điền giá trị textbox
  }
}
//khởi tạo 1 đối tươngk class webUI để sử dụng
const automationHelper = new webUI();
//Dùng đối tượng để gọi sử dụng
automationHelper.clickElement("button login");
automationHelper.fill("input password", "123456");

class HocSinh {
  diaChiTruong = "Ha Noi"; //biến toàn cục, giá trị cứng

  constructor(name, age) {
    this.hoTen = name;
    this.tuoi = age;
  }
  getInfo() {
    console.log("Name: " + this.hoTen);
    console.log("Age: " + this.tuoi);
    console.log("School Address: " + this.diaChiTruong);
  }

  //Hàm có trả về , từ khoá "get" không bắt buộc
  //Chữ "get" biến hàm thành getter (giống biến)
  get getTuoi() {
    return this.tuoi;
  }
}
const HocSinh1 = new HocSinh("Loc", 20);
HocSinh1.getInfo();
console.log("Tuoi: " + HocSinh1.getTuoi);
console.log(Number(HocSinh1.getTuoi) + 12);

class NhanVien {
  hoTen = "Nguyen van A";
  tuoi = 30;

  getInfo() {
    console.log(this.hoTen);
    console.log(this.tuoi);
  }
}

const nhanVien1 = new NhanVien();
nhanVien1.getInfo();

class FileUtils{
    readFileExcel(filePath, sheetName){

    }
    writeFileExcel(filePath, sheetName, value, rowIndex, columnIndex){

    }
}
const FileUtil=new FileUtils();
FileUtil.readFileExcel("//src/test-data","login");
