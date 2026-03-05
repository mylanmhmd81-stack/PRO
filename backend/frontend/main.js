// صفحة تسجيل الدخول (login.html)
if (document.getElementById('loginForm')) {
  document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    // تحقق دخول وهمي للعرض (يمكن تعديلها لاحقًا إلى API)
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    if (username === "admin" && password === "1234") {
      window.location.href = "dashboard.html";
    } else {
      document.getElementById('loginError').textContent = "بيانات الدخول غير صحيحة!";
    }
  });
}

// زر الخروج لجميع الصفحات
if (document.getElementById('logoutBtn')) {
  document.getElementById('logoutBtn').onclick = function() {
    window.location.href = "login.html";
  }
}

// =========== الموظفون ==============
if (document.getElementById('employees')) {
  document.getElementById('openEmployeeModal').onclick = function() {
    document.getElementById('employeeModal').style.display = "block";
  };
  document.getElementById('closeModal').onclick = function() {
    document.getElementById('employeeModal').style.display = "none";
  };

  function fetchEmployees() {
    fetch('http://localhost:8000/api/employees/')
      .then(response => response.json())
      .then(data => {
        const employeesDiv = document.getElementById('employees');
        employeesDiv.innerHTML = '<ul>' + data.map(emp =>
          `<li>
            <span>👤 ${emp.name}</span>
            <span>📧 ${emp.email}</span>
            <span>🏢 ${emp.department}</span>
            <span>💼 ${emp.status==="نشط"?"نشط":"غير نشط"}</span>
            <span>💵 ${emp.salary} ريال</span>
          </li>`).join('') + '</ul>';
      });
  }
  fetchEmployees();

  document.getElementById('addEmployeeForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const employee = {
      name: document.getElementById('name').value,
      department: document.getElementById('department').value,
      email: document.getElementById('email').value,
      hire_date: document.getElementById('hire_date').value,
      salary: document.getElementById('salary').value,
      status: document.getElementById('status').value,
    };
    fetch('http://localhost:8000/api/employees/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(employee)
    })
    .then(response => response.json())
    .then(data => {
      fetchEmployees();
      document.getElementById('employeeModal').style.display = "none";
      document.getElementById('addEmployeeForm').reset();
    });
  });
}

// =========== الحضور ============
if(document.getElementById('attendanceTable')){
  function fetchAttendance(date=''){
    let url = 'http://localhost:8000/api/attendance/';
    if(date) url += `?date=${date}`;
    fetch(url)
      .then(resp => resp.json())
      .then(data => {
        let html = `<table><tr><th>الموظف</th><th>التاريخ</th><th>حضور</th><th>انصراف</th><th>الحالة</th></tr>`;
        for(let row of data){
          html += `<tr>
            <td>${row.employee_name || row.employee}</td>
            <td>${row.date}</td>
            <td>${row.check_in}</td>
            <td>${row.check_out || '-'}</td>
            <td>${row.status}</td>
          </tr>`;
        }
        html += '</table>';
        document.getElementById('attendanceTable').innerHTML = html;
      });
  }
  fetchAttendance();
  if(document.getElementById('filterAttendance')){
    document.getElementById('filterAttendance').onclick = function(){
      const date = document.getElementById('attendance-date').value;
      fetchAttendance(date);
    }
  }
}

// =========== الإجازات ============
if(document.getElementById('leaveTable')){
  function fetchLeaves(){
    fetch('http://localhost:8000/api/leaves/')
      .then(resp => resp.json())
      .then(data => {
        let html = `<table><tr><th>الموظف</th><th>نوع</th><th>من</th><th>إلى</th><th>الحالة</th></tr>`;
        for(let leave of data){
          html += `<tr>
            <td>${leave.employee_name || leave.employee}</td>
            <td>${leave.type}</td>
            <td>${leave.start_date}</td>
            <td>${leave.end_date}</td>
            <td>${leave.status}</td>
          </tr>`;
        }
        html += '</table>';
        document.getElementById('leaveTable').innerHTML = html;
      });
  }
  fetchLeaves();

  document.getElementById('openLeaveModal').onclick = function(){
    document.getElementById('leaveModal').style.display = "block";
  };
  document.getElementById('closeLeaveModal').onclick = function(){
    document.getElementById('leaveModal').style.display = "none";
  };

  document.getElementById('addLeaveForm').addEventListener('submit', function(e){
    e.preventDefault();
    let leave = {
      employee: document.getElementById('leave-employee-id').value,
      type: document.getElementById('leave-type').value,
      start_date: document.getElementById('leave-start-date').value,
      end_date: document.getElementById('leave-end-date').value,
      reason: document.getElementById('leave-reason').value,
      status: "قيد المراجعة"
    };
    fetch('http://localhost:8000/api/leaves/', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify(leave)
    }).then(()=>{fetchLeaves();document.getElementById('leaveModal').style.display="none";});
  });
}

// =========== الرواتب ============
if(document.getElementById('salaryTable')){
  fetch('http://localhost:8000/api/salaries/')
    .then(resp=>resp.json())
    .then(data=>{
      let html = `<table><tr><th>الموظف</th><th>الشهر</th><th>الراتب الأساسي</th><th>العلاوات</th><th>الخصومات</th><th>الصافي</th></tr>`;
      for(let sal of data){
        html += `<tr>
          <td>${sal.employee_name || sal.employee}</td>
          <td>${sal.month}</td>
          <td>${sal.basic}</td>
          <td>${sal.bonuses}</td>
          <td>${sal.deductions}</td>
          <td>${sal.net}</td>
        </tr>`;
      }
      html += '</table>';
      document.getElementById('salaryTable').innerHTML = html;
    });
}