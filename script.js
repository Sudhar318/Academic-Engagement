let performanceChart;

// Temporary in-memory user store
let users = {};

function showRegister() {
  document.getElementById('loginPage').style.display = 'none';
  document.getElementById('registerPage').style.display = 'flex';
}

function showLogin() {
  document.getElementById('registerPage').style.display = 'none';
  document.getElementById('loginPage').style.display = 'flex';
}

function register() {
  const user = document.getElementById('registerUsername').value;
  const pass = document.getElementById('registerPassword').value;

  if (user && pass) {
    if (users[user]) {
      alert("User already exists!");
    } else {
      users[user] = pass;
      alert("Registered successfully!");
      showLogin();
    }
  } else {
    alert("Please enter both username and password.");
  }
}

function login() {
  const user = document.getElementById('loginUsername').value;
  const pass = document.getElementById('loginPassword').value;

  if (users[user] && users[user] === pass) {
    document.getElementById('loginPage').style.display = 'none';
    document.getElementById('mainDashboard').style.display = 'block';
  } else {
    alert("Invalid login. Register if you're a new user.");
  }
}

function logout() {
  document.getElementById('mainDashboard').style.display = 'none';
  document.getElementById('loginPage').style.display = 'flex';

  document.getElementById('loginUsername').value = "";
  document.getElementById('loginPassword').value = "";
}

const studentData = {
  Alice: {
    session: [40, 45, 50, 42],
    academic: [
      "Completed 4 assignments on time",
      "Scored 92% in Mathematics",
      "Presented a seminar on AI"
    ],
    cocurricular: [
      "Participated in college drama",
      "Won 2nd prize in debate competition"
    ]
  },
  Bob: {
    session: [35, 40, 38, 45],
    academic: [
      "Completed 3 out of 4 assignments",
      "Scored 85% in Computer Science"
    ],
    cocurricular: [
      "Member of college football team",
      "Volunteered for tech fest"
    ]
  },
  Charlie: {
    session: [30, 28, 35, 40],
    academic: [
      "Missed 1 assignment",
      "Scored 75% in English",
      "Improved performance in Physics"
    ],
    cocurricular: [
      "Participated in music club",
      "Helped organize cultural events"
    ]
  },
  Diana: {
    session: [55, 58, 60, 62],
    academic: [
      "Submitted all assignments early",
      "Scored 96% in Biology",
      "Published article in campus journal"
    ],
    cocurricular: [
      "Lead dancer in college fest",
      "Won 1st prize in quiz competition"
    ]
  },
  Ethan: {
    session: [42, 44, 46, 48],
    academic: [
      "Submitted all assignments",
      "Scored 88% in Chemistry"
    ],
    cocurricular: [
      "Member of NSS",
      "Participated in yoga day program"
    ]
  }
};

function showStudent(name) {
  document.getElementById("studentName").innerText = name;

  const data = studentData[name];

  if (performanceChart) performanceChart.destroy();

  const ctx = document.getElementById("performanceChart").getContext("2d");
  performanceChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
      datasets: [{
        label: "Session Duration (mins)",
        data: data.session,
        borderColor: "#7e57c2",
        backgroundColor: "#d1c4e9",
        fill: true,
        tension: 0.3
      }]
    },
    options: {
      responsive: true,
      scales: {
        y: { beginAtZero: true, max: 100 }
      }
    }
  });

  const academicList = document.getElementById("academicList");
  const cocurricularList = document.getElementById("cocurricularList");
  academicList.innerHTML = "";
  cocurricularList.innerHTML = "";

  data.academic.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    academicList.appendChild(li);
  });

  data.cocurricular.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    cocurricularList.appendChild(li);
  });
}
