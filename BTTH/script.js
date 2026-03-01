const students = [
  { id: 1, name: "Nguyen Van A", age: 20, gpa: 8.5, status: "active" },
  { id: 2, name: "Tran Thi Bich", age: 17, gpa: 7.2, status: "active" },
  { id: 3, name: "Le Hoang Cuong", age: 22, gpa: 9.1, status: "inactive" },
  { id: 4, name: "Pham Thi Dung", age: 19, gpa: 6.8, status: "active" },
];

let nextId = 5;

const createStudent = () => {
  const name = prompt(`Nhập họ và tên sinh viên:`);
  if (!name || name.trim() === ``) {
    alert(`Tên không được để trống!`);
    return;
  }

  const age = +prompt(`Nhập tuổi (số nguyên):`);
  if (isNaN(age) || age <= 0) {
    alert(`Tuổi phải là số nguyên dương!`);
    return;
  }

  const gpa = +prompt(`Nhập điểm trung bình (0-10):`);
  if (isNaN(gpa) || gpa <= 0 || gpa >= 10) {
    alert(`GPA phải là số từ 0 đến 10!`);
    return;
  }

  const status = prompt(`Trạng thái (active/inactive)`).trim().toLowerCase();
  if (status !== "active" && status !== "inactive") {
    alert(`Trạng thái chỉ được là 'active' hoặc 'inactive'!`);
    return;
  }

  const newStudent = {
    id: nextId++,
    name: name.trim(),
    age,
    gpa,
    status,
  };
  students.push(newStudent);
  alert(`Đã thêm sinh viên mới thành công!
   ID: ${newStudent.id} | Tên: ${newStudent.name} | Tuổi: ${newStudent.age} | GPA: ${newStudent.gpa} | Status: ${newStudent.status}`);
};

const readAllStudents = () => {
  let total = `===== ALL STUDENTS =====\n`;
  students.forEach((student) => {
    total += `ID: ${student.id} | Name: ${student.name} | Age: ${student.age} | GPA: ${student.gpa} | Status: ${student.status}\n`;
  });
  total += `Total: ${students.length} student(s)`;
  alert(total);
};

const flterScholarship = () => {
  const eligible = students.filter((student) => student.gpa >= 8.0);
  let total = `===== SCHOLARSHIP CANDIDATES (GPA > 8.0) =====\n`;
  eligible.forEach((student) => {
    total += `ID: ${student.id} | Name: ${student.name} | Age: ${student.age} | GPA: ${student.gpa} | Status: ${student.status}\n`;
  });
  total += `Total: ${eligible.length} student(s)`;
  alert(total);
};

const updateProfile = () => {
  const id = +prompt(`Nhập ID sinh viên cần cập nhật`);
  const student = students.find((s) => s.id === id);
  if (!student) {
    alert(`Không tìm thấy sinh viên với ID này!`);
    return;
  }

  alert(`Found:
    ID: ${student.id} | Name: ${student.name} | Age: ${student.age} | GPA: ${student.gpa} | Status: ${student.status}
    
    Leave blank to keep current value`);

  const newName = prompt(`Tên hiện tại: ${student.name}
    Nhập tên mới`);
  if (newName && newName.trim() !== "") {
    student.name = newName.trim();
  }

  const newGpa = +prompt(`GPA hiện tại: ${student.gpa}
      Nhập GPA mới`);
  if (newGpa !== "") {
    if (!isNaN(newGpa) && newGpa >= 0 && newGpa <= 10) {
      student.gpa = newGpa;
    } else if (newGpa !== "") {
      student.gpa = newGpa;
    }
  }

  alert(`Student updated successfully!
    ID: ${student.id} | Name: ${student.name} | Age: ${student.age} | GPA: ${student.gpa} | Status: ${student.status}`);
};

const deleteRecord = () => {
  const id = +prompt(`Nhập ID sinh viên cần xóa`);
  const student = students.find((s) => s.id === id);

  if (!student) {
    alert("Không tìm thấy sinh viên với ID này!");
    return;
  }

  const confirm = `Are you sure you want to delete?
  ID: ${student.id} | Name: ${student.name} | Age: ${student.age} | GPA: ${student.gpa} | Status: ${student.status}
  
  Type "yes" to comfirm:`;

  const answer = prompt(confirm).trim().toLowerCase();
  if (answer === "yes") {
    const index = students.findIndex((s) => s.id === id);
    if (index !== -1) {
      students.splice(index, 1);
      alert(`Student ${student.name} has been delete`);
    }
  } else {
    alert(`Deletion cancelled`);
  }
};

const complianceVerify = () => {
  const hasUnder18 = students.some((student) => student.age < 18);
  const minors = students.filter((student) => student.age < 18);

  const allActive = students.every((student) => student.status === "active");
  const inactives = students.filter((student) => student.status !== "active");

  let output = "===== COMPLIANCE VERIFICATION =====\n\n";

  output +=
    "Has at least one student under 18: " + (hasUnder18 ? "YES" : "NO") + "\n";
  if (hasUnder18) {
    output += "Minors found:\n";
    minors.forEach((minor) => {
      output += `-> ${minor.name} (Age: ${minor.age})\n`;
    });
  } else {
    output += "No minors found.\n";
  }
  output += "\n";

  output +=
    'All students have "active" status: ' + (allActive ? "YES" : "NO") + "\n";
  if (!allActive) {
    output += "Inactive students:\n";
    inactives.forEach((inactive) => {
      output += `-> ${inactive.name} (Status: ${inactive.status})\n`;
    });
  } else {
    output += "No inactive students found.\n";
  }

  alert(output);
};

const academicStats = () => {
  if (students.length === 0) {
    alert(
      `===== ACADEMIC STATISTICS =====
      Chưa có sinh viên nào trong danh sách!`,
    );
    return;
  }

  const totalGpa = students.reduce((sum, student) => sum + student.gpa, 0);

  const avgGpa = totalGpa / students.length;

  const maxGpa = Math.max(...students.map((s) => s.gpa));
  const minGpa = Math.min(...students.map((s) => s.gpa));

  const highestStudent = students.find((s) => s.gpa === maxGpa);

  const lowestStudent = students.find((s) => s.gpa === minGpa);

  let output;
  ((output += `===== ACADEMIC STATISTICS =====
  Total students: ${students.length};
  Total GPA sum: ${totalGpa.toFixed(2)}
  Average GPA: ${avgGpa.toFixed(2)}


  Highest GPA: ${highestStudent.name} (${maxGpa})
  Lowest GPA: ${lowestStudent.name} (${minGpa})`),
    alert(output));
};

const dataNormalization = () => {
  if (students.length === 0) {
    alert("Danh sách hiện tại rỗng.");
    return;
  }

  const normalized = students.map((student) => ({
    id: student.id,
    name: student.name.toUpperCase(),
    age: student.age,
    gpa: student.gpa,
    status: student.status,
  }));

  let output = "===== NORMALIZED DATA (UPPERCASE NAMES) =====\n\n";

  normalized.forEach((student) => {
    output += `ID: ${student.id} | Name: ${student.name} | Age: ${student.age} | GPA: ${student.gpa} | Status: ${student.status}\n`;
  });

  output += `Total: ${normalized.length} student(s)`;

  alert(output);
};

let choice;
do {
  choice = prompt(`==== STUDENT MANAGEMENT SYSTEM ====
        1.Create Student
        2.Read All Students
        3.Filter Scholarship
        4.Update Profile
        5.Delete Record
        6.Compliance Verify
        7.Academic Stats
        8.Data Normalization
        0.Exit
        ===================================
        Enter your choice:
                    `);

  switch (choice) {
    case "1":
      createStudent();
      break;

    case "2":
      readAllStudents();
      break;

    case "3":
      flterScholarship();
      break;

    case "4":
      updateProfile();
      break;

    case "5":
      deleteRecord();
      break;

    case "6":
      complianceVerify();
      break;

    case "7":
      academicStats();
      break;

    case "8":
      dataNormalization();
      break;

    case "0":
      alert(`GoodBye! Thank you for using Student Management System`);
      break;

    default:
      alert(`Invalid choice! Please enter a number from 0 to 8`);
      break;
  }
} while (choice !== "0");
