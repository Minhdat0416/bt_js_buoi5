function tinhKetQua() {
  let diemChuan = Number(document.getElementById("diemChuan").value);
  let m1 = Number(document.getElementById("mon1").value);
  let m2 = Number(document.getElementById("mon2").value);
  let m3 = Number(document.getElementById("mon3").value);
  let  khuVuc = document.getElementById("khuVuc").value;
  let doiTuong = document.getElementById("doiTuong").value;

  // Nếu có môn bị 0
  if (m1 === 0 || m2 === 0 || m3 === 0) {
    document.getElementById("ketQua").innerText =
      " RỚT (có môn 0 điểm)";
    return;
  }

  // Điểm khu vực
  let diemKV = 0;
  switch (khuVuc) {
    case "A":
      diemKV = 2;
      break;
    case "B":
      diemKV = 1;
      break;  
      break;
    default:
      diemKV = 0;
  }

  // Điểm đối tượng
  let diemDT = 0;
  switch (doiTuong) {
    case "1":
      diemDT = 2.5;
      break;
    case "2":
      diemDT = 1.5;
      break;
    case "3":
      diemDT = 1;
      break;
    default:
      diemDT = 0;
  }

  let tongDiem = m1 + m2 + m3 + diemKV + diemDT;

  if (tongDiem >= diemChuan) {
    document.getElementById("ketQua").innerText =
      ` ĐẬU - Tổng điểm: ${tongDiem}`;
  } else {
    document.getElementById("ketQua").innerText =
      ` RỚT - Tổng điểm: ${tongDiem}`;
  }
}

//bài 2
function tinhTienDien() {
    let name= document.getElementById("name").value;
    let kw = document.getElementById("kw").value;
    let tien = 0;

    if (kw <= 0 || name === "") {
    document.getElementById("result").innerText =
      "Vui lòng nhập đầy đủ thông tin!";
    return;
  }

  if (kw <= 50) {
    tien = kw * 500;
  } 
  else if (kw <= 100) {
    tien = 50 * 500 + (kw - 50) * 650;
  } 
  else if (kw <= 200) {
    tien = 50 * 500 + 50 * 650 + (kw - 100) * 850;
  } 
  else if (kw <= 350) {
    tien =
      50 * 500 +
      50 * 650 +
      100 * 850 +
      (kw - 200) * 1100;
  } 
  else {
    tien =
      50 * 500 +
      50 * 650 +
      100 * 850 +
      150 * 1100 +
      (kw - 350) * 1300;
  }

  document.getElementById("result").innerText =
    "Khách hàng: " + name +
    "\nTiền điện phải trả: " + tien.toLocaleString() + " đ";
}

//Bài 3
document.querySelector("#btnTinhThue").onclick = function () {
  // INPUT
  let hoTen = document.querySelector("#hoTen").value;
  let tongThuNhapNam = Number(document.querySelector("#tongThuNhap").value);
  let soNguoiPhuThuoc = Number(
    document.querySelector("#soNguoiPhuThuoc").value
  );

  // PROCESS
  let thuNhapChiuThue =
    tongThuNhapNam - 4e6 - soNguoiPhuThuoc * 1.6e6;

  let ketQua = document.querySelector("#ketQuaThue");
  ketQua.classList.remove("d-none");

  if (thuNhapChiuThue <= 0) {
    ketQua.innerHTML = `Anh/Chị <b>${hoTen}</b> không phải đóng thuế.`;
    return;
  }

  let thue = 0;

  if (thuNhapChiuThue <= 60e6) {
    thue = thuNhapChiuThue * 0.05;
  } else if (thuNhapChiuThue <= 120e6) {
    thue = 60e6 * 0.05 + (thuNhapChiuThue - 60e6) * 0.1;
} else if (thuNhapChiuThue <= 210e6) {
    thue =
      60e6 * 0.05 +
      60e6 * 0.1 +
      (thuNhapChiuThue - 120e6) * 0.15;
  } else if (thuNhapChiuThue <= 384e6) {
    thue =
      60e6 * 0.05 +
      60e6 * 0.1 +
      90e6 * 0.15 +
      (thuNhapChiuThue - 210e6) * 0.2;
  } else if (thuNhapChiuThue <= 624e6) {
    thue =
      60e6 * 0.05 +
      60e6 * 0.1 +
      
      90e6 * 0.15 +
      174e6 * 0.2 +
      (thuNhapChiuThue - 384e6) * 0.25;
  } else if (thuNhapChiuThue <= 960e6) {
    thue =
      60e6 * 0.05 +
      60e6 * 0.1 +
      90e6 * 0.15 +
      174e6 * 0.2 +
      240e6 * 0.25 +
      (thuNhapChiuThue - 624e6) * 0.3;
  } else {
    thue =
      60e6 * 0.05 +
      60e6 * 0.1 +
      90e6 * 0.15 +
      174e6 * 0.2 +
      240e6 * 0.25 +
      336e6 * 0.3 +
      (thuNhapChiuThue - 960e6) * 0.35;
  }

  // OUTPUT
  let formatter = new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
  });

  ketQua.innerHTML = `
    Anh/Chị <b>${hoTen}</b><br/>
    Thu nhập chịu thuế: <b>${formatter.format(thuNhapChiuThue)}</b><br/>
    Thuế phải nộp: <b class="text-danger">${formatter.format(thue)}</b>
  `;
};

//bài 4
function xuLyLoaiKhachHang() {
    let loai = document.getElementById("loaiKhachHang").value;
    let ketNoiBox = document.getElementById("ketNoiBox");

    if (loai === "doanhNghiep") {
        ketNoiBox.style.display = "block";
    } else {
        ketNoiBox.style.display = "none";
        document.getElementById("soKetNoi").value = "";
    }
}

function tinhTienCap() {
    let loai = document.getElementById("loaiKhachHang").value;
    let maKH = document.getElementById("maKhachHang").value;
    let soKenh = Number(document.getElementById("soKenh").value);
    let tongTien = 0;

    if (loai === "nhaDan") {
        tongTien =
            4.5 +          // phí xử lý hóa đơn
            20.5 +         // phí dịch vụ cơ bản
            soKenh * 7.5;  // kênh cao cấp
    }

    if (loai === "doanhNghiep") {
        let soKetNoi = Number(document.getElementById("soKetNoi").value);

        let phiDichVu = 75;
        if (soKetNoi > 10) {
            phiDichVu += (soKetNoi - 10) * 5;
        }

        tongTien =
            15 +           // phí xử lý hóa đơn
            phiDichVu +    // phí dịch vụ
            soKenh * 50;   // kênh cao cấp
    }

    document.getElementById("ketQuab4").innerHTML =
        `Mã KH: <strong>${maKH}</strong><br>
         Tổng tiền cáp: <strong>$${tongTien.toFixed(2)}</strong>`;
}