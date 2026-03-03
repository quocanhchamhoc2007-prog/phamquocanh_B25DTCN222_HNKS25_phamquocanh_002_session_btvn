let dsPhim = [
 {
    id: 1,
    name: "đèn âm hồn",
    date: "11:00",
    price: 100
  }
];

const isValidTime = (time) => {
  return /^([01]\d|2[0-3]):([0-5]\d)$/.test(time);
};

const printDs = () => {
  if (dsPhim.length === 0) {
    console.log("Danh sách phim trống!");
    return;
  }
  console.log("===== DANH SÁCH PHIM =====");
  dsPhim.forEach((p) => {
    console.log(
      `ID: ${p.id} | Tên: ${p.name} | Giờ chiếu: ${p.date} | Giá vé: ${p.price} VND`
    );
  });
};

const addPhim = () => {
  let id = +prompt("Nhập ID phim:");
  if (dsPhim.some((p) => p.id === id)) {
    alert("ID phim đã tồn tại, vui lòng chọn ID khác.");
    return;
  }

  let name = prompt("Nhập tên phim:").toLowerCase();
  if (dsPhim.some((p) => p.name === name)) {
    alert("Tên phim đã có trong hệ thống.");
    return;
  }

  let date = prompt("Nhập thời gian chiếu (hh:mm):");
  if (!isValidTime(date)) {
    alert("Thời gian chiếu không hợp lệ. Định dạng là 'hh:mm'.");
    return;
  }

  let price = +prompt("Nhập giá vé:");
  if (isNaN(price) || price <= 0) {
    alert("Giá vé phải là số và lớn hơn 0.");
    return;
  }

  dsPhim.push({ id, name, date, price });
  alert(`Đã thêm phim: ${name}`);
};

const deletePhim = () => {
  let name = prompt("Nhập tên phim cần xóa:").toLowerCase();
  let index = dsPhim.findIndex((p) => p.name === name);

  if (index === -1) {
    alert("Tên phim không tồn tại.");
    return;
  }

  let confirmDelete = prompt(
    `Bạn có chắc chắn muốn xóa phim: ${name}? (có/không)`
  ).toLowerCase();

  if (confirmDelete === "có") {
    dsPhim.splice(index, 1);
    alert("Xóa phim thành công!");
  } else {
    alert("Hủy xóa phim.");
  }
};

const updatePhim = () => {
  let name = prompt("Nhập tên phim cần cập nhật:").toLowerCase();
  let phim = dsPhim.find((p) => p.name === name);

  if (!phim) {
    alert("Tên phim không tồn tại!");
    return;
  }

  let newDate = prompt("Nhập thời gian chiếu mới (hh:mm):");
  if (!isValidTime(newDate)) {
    alert("Thời gian chiếu không hợp lệ. Định dạng là 'hh:mm'.");
    return;
  }

  let newPrice = +prompt("Nhập giá vé mới:");
  if (isNaN(newPrice) || newPrice <= 0) {
    alert("Giá vé phải là số và lớn hơn 0.");
    return;
  }

  phim.date = newDate;
  phim.price = newPrice;

  alert(`Đã cập nhật phim: ${name}`);
};

const searchPhim = () => {
  let choice = prompt(`
1. Tìm theo tên
2. Tìm theo thời gian
0. Thoát
`);

  if (choice === "1") {
    let name = prompt("Nhập tên phim:").toLowerCase();
    let phim = dsPhim.find((p) => p.name === name);

    if (!phim) {
      alert("Tên phim không tồn tại.");
      return;
    }

    alert(
      `Phim tìm thấy: ${phim.name}, Giờ chiếu: ${phim.date}, Giá vé: ${phim.price}`
    );
  }

  if (choice === "2") {
    let time = prompt("Nhập thời gian chiếu (hh:mm):");
    let list = dsPhim.filter((p) => p.date === time);

    if (list.length === 0) {
      alert("Không tìm thấy phim với thời gian chiếu này.");
      return;
    }

    list.forEach((p) => {
      alert(
        `Phim tìm thấy: ${p.name}, Giờ chiếu: ${p.date}, Giá vé: ${p.price}`
      );
    });
  }
};

const filterByTime = () => {
  let time = prompt("Nhập thời gian chiếu (hh:mm):");
  if (!isValidTime(time)) {
    alert("Thời gian chiếu không hợp lệ. Định dạng là 'hh:mm'.");
    return;
  }

  let list = dsPhim.filter((p) => p.date === time);
  if (list.length === 0) {
    alert("Không có phim nào trong khoảng thời gian này.");
    return;
  }

  list.forEach((p) => {
    alert(`Phim: ${p.name}, Giá vé: ${p.price}`);
  });
};

const totalMoney = () => {
  let total = dsPhim.reduce((sum, p) => sum + p.price, 0);
  alert(`Tổng số tiền của vé phim hiện tại là: ${total} VND`);
};

const sortPhim = () => {
  let choice = prompt(`
1. Sắp xếp tăng dần
2. Sắp xếp giảm dần
`);

  if (choice === "1") {
    dsPhim.sort((a, b) => a.price - b.price);
  }

  if (choice === "2") {
    dsPhim.sort((a, b) => b.price - a.price);
  }

  printDs();
};
let choice;
do {
  choice = prompt(`
1. Hiển thị danh sách phim
2. Thêm phim
3. Xóa phim
4. Cập nhật phim
5. Tìm phim
6. Lọc phim theo thời gian
7. Tính tổng tiền vé
8. Sắp xếp phim theo giá
9. Tìm phim theo khoảng giá
0. Thoát
`);

  switch (choice) {
    case "1":
      printDs();
      break;
    case "2":
      addPhim();
      break;
    case "3":
      deletePhim();
      break;
    case "4":
      updatePhim();
      break;
    case "5":
      searchPhim();
      break;
    case "6":
      filterByTime();
      break;
    case "7":
      totalMoney();
      break;
    case "8":
      sortPhim();
      break;
    case "9":
      break;
    case "0":
      alert("Thoát chương trình!");
      break;
    default:
      alert("Vui lòng chọn từ 0 - 9");
  }
} while (choice !== "0");