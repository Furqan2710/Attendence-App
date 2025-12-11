let students = JSON.parse(localStorage.getItem("students")) || [];
let attendance = JSON.parse(localStorage.getItem("attendance")) || {};

// ------------------ PAGE SWITCH ------------------------
function showPage(id) {
  document.querySelectorAll(".page").forEach(p => p.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");

  if (id === "studentsList") loadStudentsList();
  if (id === "attendance") loadAttendanceTable();
  if (id === "home") updateDashboardStats();
}

// ------------------ THEME ------------------------
function toggleTheme() {
  document.body.classList.toggle("dark");
  localStorage.setItem("theme", document.body.classList.contains("dark"));
}

if (localStorage.getItem("theme") === "true") {
  document.body.classList.add("dark");
}

// ------------------ ADD STUDENT ------------------------
function addStudent() {
  let name = document.getElementById("st_name").value.trim();
  let roll = document.getElementById("st_roll").value.trim();

  if (!name || !roll) {
    Swal.fire("Error", "Please fill all fields", "error");
    return;
  }

  if (students.some(s => s.roll === roll)) {
    Swal.fire("Error", "Roll Number already exists!", "error");
    return;
  }

  students.push({ name, roll });
  localStorage.setItem("students", JSON.stringify(students));

  Swal.fire("Success", "Student Added!", "success");

  document.getElementById("st_name").value = "";
  document.getElementById("st_roll").value = "";
}

// ------------------ STUDENTS LIST ------------------------
function loadStudentsList() {
  let body = document.getElementById("studentsBody");
  body.innerHTML = "";

  students.forEach(s => {
    body.innerHTML += `
      <tr>
        <td>${s.name}</td>
        <td>${s.roll}</td>
      </tr>`;
  });
}

// ------------------ ATTENDANCE ------------------------
function loadAttendanceTable() {
  let body = document.querySelector("#attendanceTable tbody");
  body.innerHTML = "";

  students.forEach(s => {

    let status = attendance[s.roll] ?? "absent";

    body.innerHTML += `
      <tr>
        <td>${s.name}</td>
        <td>${s.roll}</td>

        <td>
          <input type="radio" name="att_${s.roll}" value="present"
          ${status === "present" ? "checked" : ""}>
        </td>

        <td>
          <input type="radio" name="att_${s.roll}" value="absent"
          ${status === "absent" ? "checked" : ""}>
        </td>
      </tr>`;
  });
}

function saveAttendance() {
  students.forEach(s => {
    let selected = document.querySelector(`input[name="att_${s.roll}"]:checked`);
    attendance[s.roll] = selected ? selected.value : "absent";
  });

  localStorage.setItem("attendance", JSON.stringify(attendance));
  Swal.fire("Success", "Attendance Updated!", "success");
  updateDashboardStats();
}

// ------------------ DASHBOARD STATS ------------------------
function updateDashboardStats() {
  let total = students.length;
  let present = Object.values(attendance).filter(v => v === "present").length;
  let absent = total - present;

  let percent = total ? Math.round((present / total) * 100) : 0;

  document.getElementById("stat_total").innerText = total;
  document.getElementById("stat_present").innerText = present;
  document.getElementById("stat_absent").innerText = absent;
  document.getElementById("stat_percent").innerText = percent + "%";
}

// ------------------ LOGOUT ------------------------
function logout() {
  window.location.href = "index.html";
}
