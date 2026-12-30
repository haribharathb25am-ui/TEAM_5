lucide.createIcons();

/* ===== SAMPLE STUDENT COHORT DATA ===== */

const studentsData = [
    {
        regNo: "20260014",
        name: "Arjun Mehta",
        yearSem: "2nd Year • Sem 4",
        department: "CSE",
        attendance: 54,
        cgpa: 5.6,
        riskLevel: "High",
        riskProb: 78,
        mentor: "Dr. R. Srinivasan",
        notes: "Attendance dropped below 60%, 30 days fee delay, and 4 missed LMS weeks."
    },
    {
        regNo: "20260042",
        name: "Priya Nair",
        yearSem: "3rd Year • Sem 6",
        department: "ECE",
        attendance: 63,
        cgpa: 6.1,
        riskLevel: "High",
        riskProb: 68,
        mentor: "Dr. Kavitha Rao",
        notes: "Low assignment completion (52%) and high commute time (75 mins)."
    },
    {
        regNo: "20260001",
        name: "Student Name",
        yearSem: "2nd Year • Sem 4",
        department: "CSE - AIML",
        attendance: 82,
        cgpa: 7.85,
        riskLevel: "Moderate",
        riskProb: 44,
        mentor: "Faculty Mentor",
        notes: "3 pending assignments; overall attendance and CGPA trending upward."
    },
    {
        regNo: "20260027",
        name: "Karthik Subramanian",
        yearSem: "2nd Year • Sem 4",
        department: "IT",
        attendance: 69,
        cgpa: 6.5,
        riskLevel: "Moderate",
        riskProb: 52,
        mentor: "Prof. Meena Iyer",
        notes: "Moderate financial stress reported; scheduled for academic support."
    },
    {
        regNo: "20260089",
        name: "Sneha Verma",
        yearSem: "1st Year • Sem 2",
        department: "MECH",
        attendance: 58,
        cgpa: 5.9,
        riskLevel: "High",
        riskProb: 72,
        mentor: "Prof. V. Anand",
        notes: "Repeated absences in morning labs and low class participation."
    },
    {
        regNo: "20260103",
        name: "Rohan Deshmukh",
        yearSem: "3rd Year • Sem 6",
        department: "CSE - AIML",
        attendance: 91,
        cgpa: 8.7,
        riskLevel: "Low",
        riskProb: 14,
        mentor: "Dr. S. Lakshmi",
        notes: "Consistent high attendance, active LMS engagement, zero fee delays."
    },
    {
        regNo: "20260118",
        name: "Ananya Krishnan",
        yearSem: "2nd Year • Sem 4",
        department: "ECE",
        attendance: 86,
        cgpa: 8.2,
        riskLevel: "Low",
        riskProb: 19,
        mentor: "Dr. Kavitha Rao",
        notes: "Strong academic standing; completed all assignments on time."
    },
    {
        regNo: "20260135",
        name: "Vikram Joshi",
        yearSem: "4th Year • Sem 8",
        department: "MECH",
        attendance: 73,
        cgpa: 6.8,
        riskLevel: "Moderate",
        riskProb: 47,
        mentor: "Prof. V. Anand",
        notes: "Borderline attendance (73%); advised to attend upcoming review sessions."
    }
];

/* ===== TOAST HELPER ===== */

const toastEl = document.getElementById("adminToast");
let toastTimer = null;

function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toastEl.classList.remove("show");
    }, 3000);
}

/* ===== STUDENT TABLE & FILTERING ===== */

const tableBody = document.getElementById("studentTableBody");
const searchInput = document.getElementById("studentSearch");
const deptFilter = document.getElementById("deptFilter");
const riskFilter = document.getElementById("riskFilter");
const studentCountLabel = document.getElementById("studentCountLabel");

function getFilteredStudents() {
    const query = searchInput.value.trim().toLowerCase();
    const dept = deptFilter.value;
    const risk = riskFilter.value;

    return studentsData.filter(student => {
        const matchesQuery =
            student.name.toLowerCase().includes(query) ||
            student.regNo.toLowerCase().includes(query);
        const matchesDept = dept === "all" || student.department === dept;
        const matchesRisk = risk === "all" || student.riskLevel === risk;
        return matchesQuery && matchesDept && matchesRisk;
    });
}

function renderStudentTable() {
    const filtered = getFilteredStudents();
    tableBody.innerHTML = "";

    if (filtered.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="7" style="text-align:center; padding: 28px; color: #6b7280;">
                    No students match the selected filters.
                </td>
            </tr>
        `;
        studentCountLabel.textContent = "Showing 0 students";
        return;
    }

    filtered.forEach(student => {
        const row = document.createElement("tr");
        const riskClass = student.riskLevel.toLowerCase();
        const barClass = student.attendance < 75 ? "mini-bar-fill low" : "mini-bar-fill";

        row.innerHTML = `
            <td><strong>${student.regNo}</strong></td>
            <td>
                <div class="student-name-cell">${student.name}</div>
                <div class="student-sub-cell">${student.yearSem}</div>
            </td>
            <td>${student.department}</td>
            <td>
                <div class="mini-progress">
                    <div class="mini-bar">
                        <div class="${barClass}" style="width: ${student.attendance}%"></div>
                    </div>
                    <span>${student.attendance}%</span>
                </div>
            </td>
            <td>${student.cgpa.toFixed(2)}</td>
            <td><span class="risk-pill ${riskClass}">${student.riskLevel} (${student.riskProb}%)</span></td>
            <td>
                <button class="action-btn" data-reg="${student.regNo}">Review</button>
            </td>
        `;
        tableBody.appendChild(row);
    });

    studentCountLabel.textContent = `Showing ${filtered.length} of ${studentsData.length} monitored students`;
}

searchInput.addEventListener("input", renderStudentTable);
deptFilter.addEventListener("change", renderStudentTable);
riskFilter.addEventListener("change", renderStudentTable);

renderStudentTable();

/* ===== CSV EXPORT ===== */

document.getElementById("exportCsvBtn").addEventListener("click", () => {
    const rows = getFilteredStudents();
    const headers = ["RegNo", "Name", "Department", "YearSem", "AttendancePct", "CGPA", "RiskLevel", "RiskProbPct"];
    const csvLines = [
        headers.join(","),
        ...rows.map(s => [
            s.regNo,
            `"${s.name}"`,
            `"${s.department}"`,
            `"${s.yearSem}"`,
            s.attendance,
            s.cgpa,
            s.riskLevel,
            s.riskProb
        ].join(","))
    ];

    const blob = new Blob([csvLines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "edutrack_student_risk_report.csv";
    link.click();
    URL.revokeObjectURL(url);
    showToast(`Exported ${rows.length} student records to CSV.`);
});

/* ===== STUDENT DETAIL MODAL ===== */

const modal = document.getElementById("studentModal");
const closeModalBtn = document.getElementById("closeModalBtn");
let selectedStudent = null;

tableBody.addEventListener("click", event => {
    const btn = event.target.closest(".action-btn");
    if (!btn) return;

    const regNo = btn.getAttribute("data-reg");
    selectedStudent = studentsData.find(s => s.regNo === regNo);
    if (!selectedStudent) return;

    document.getElementById("modalStudentName").textContent = selectedStudent.name;
    document.getElementById("modalStudentMeta").textContent = `${selectedStudent.regNo} • ${selectedStudent.department} • ${selectedStudent.yearSem}`;
    document.getElementById("modalAttendance").textContent = `${selectedStudent.attendance}%`;
    document.getElementById("modalCgpa").textContent = selectedStudent.cgpa.toFixed(2);
    document.getElementById("modalRiskProb").textContent = `${selectedStudent.riskProb}% (${selectedStudent.riskLevel})`;
    document.getElementById("modalMentor").textContent = selectedStudent.mentor;
    document.getElementById("modalNotes").textContent = selectedStudent.notes;

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
});

function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
}

closeModalBtn.addEventListener("click", closeModal);
modal.addEventListener("click", event => {
    if (event.target === modal) closeModal();
});

document.getElementById("modalNotifyBtn").addEventListener("click", () => {
    if (!selectedStudent) return;
    showToast(`Warning alert sent to ${selectedStudent.name} (${selectedStudent.regNo}).`);
    closeModal();
});

document.getElementById("modalInterveneBtn").addEventListener("click", () => {
    if (!selectedStudent) return;
    const kpiEl = document.getElementById("kpiInterventions");
    kpiEl.textContent = String(Number(kpiEl.textContent) + 1);
    showToast(`Mentor intervention logged for ${selectedStudent.name}.`);
    closeModal();
});

/* ===== CHARTS ===== */

new Chart(document.getElementById("riskDistributionChart"), {
    type: "doughnut",
    data: {
        labels: ["Low Risk", "Moderate Risk", "High Risk"],
        datasets: [{
            data: [892, 262, 86],
            backgroundColor: ["#10b981", "#f59e0b", "#ef4444"],
            borderWidth: 0
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "66%",
        plugins: {
            legend: { position: "bottom" }
        }
    }
});

new Chart(document.getElementById("cohortTrendChart"), {
    type: "line",
    data: {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        datasets: [
            {
                label: "Avg. Academic Score",
                data: [69, 71, 70, 74, 76, 78],
                borderColor: "#7c3aed",
                backgroundColor: "rgba(124, 58, 237, 0.1)",
                fill: true,
                tension: 0.4,
                borderWidth: 3,
                pointRadius: 5
            },
            {
                label: "Avg. Attendance",
                data: [77, 79, 78, 80, 81, 82],
                borderColor: "#10b981",
                tension: 0.4,
                borderWidth: 3,
                pointRadius: 5
            }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { position: "top" }
        },
        scales: {
            y: {
                min: 40,
                max: 100,
                ticks: {
                    callback: value => value + "%"
                }
            }
        }
    }
});

new Chart(document.getElementById("departmentChart"), {
    type: "bar",
    data: {
        labels: ["CSE - AIML", "CSE", "ECE", "IT", "MECH"],
        datasets: [
            {
                label: "High Risk Students",
                data: [12, 19, 18, 14, 23],
                backgroundColor: "#ef4444",
                borderRadius: 8
            },
            {
                label: "Moderate Risk Students",
                data: [44, 58, 52, 48, 60],
                backgroundColor: "#a78bfa",
                borderRadius: 8
            }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { position: "top" }
        },
        scales: {
            y: {
                beginAtZero: true
            }
        }
    }
});

/* ===== INTERACTIVE RISK PREDICTOR (ALIGNED WITH predict.py FEATURES) ===== */

function evaluateRisk(event) {
    if (event) event.preventDefault();

    const attendance = Number(document.getElementById("predAttendance").value);
    const assignments = Number(document.getElementById("predAssignments").value);
    const lms = Number(document.getElementById("predLms").value);
    const participation = Number(document.getElementById("predParticipation").value);
    const feeDelay = Number(document.getElementById("predFeeDelay").value);
    const gpa = Number(document.getElementById("predGpa").value);
    const commute = Number(document.getElementById("predCommute").value);
    const support = document.getElementById("predSupport").value;
    const financial = document.getElementById("predFinancial").value;

    // Weighted logistic score approximating the 9-feature model
    let z = -0.3;
    z += (75 - attendance) * 0.045;
    z += (70 - assignments) * 0.025;
    z += (5 - Math.min(lms, 15)) * 0.12;
    z += (3 - participation) * 0.25;
    z += Math.min(feeDelay, 90) * 0.02;
    z += (7.0 - gpa) * 0.45;
    z += Math.max(0, commute - 30) * 0.008;
    if (support === "No") z += 0.35;
    if (financial === "High") z += 0.65;
    else if (financial === "Medium") z += 0.25;

    const prob = Math.round((1 / (1 + Math.exp(-z))) * 100);

    const badge = document.getElementById("predRiskBadge");
    const probEl = document.getElementById("predProbability");
    const fillEl = document.getElementById("predRiskFill");
    const driversEl = document.getElementById("predDrivers");

    probEl.textContent = `${prob}%`;
    fillEl.style.width = `${prob}%`;

    if (prob >= 60) {
        badge.textContent = "High Risk";
        badge.style.background = "#fee2e2";
        badge.style.color = "#b91c1c";
        fillEl.style.background = "linear-gradient(90deg, #f59e0b, #ef4444)";
    } else if (prob >= 40) {
        badge.textContent = "Moderate Risk";
        badge.style.background = "#fef3c7";
        badge.style.color = "#b45309";
        fillEl.style.background = "linear-gradient(90deg, #22c55e, #f59e0b)";
    } else {
        badge.textContent = "Low Risk";
        badge.style.background = "#dcfce7";
        badge.style.color = "#15803d";
        fillEl.style.background = "#22c55e";
    }

    const drivers = [];
    if (attendance < 75) drivers.push(`Low attendance (${attendance}% vs 75% target)`);
    if (assignments < 65) drivers.push(`Assignment completion at ${assignments}%`);
    if (gpa < 6.5) drivers.push(`Previous CGPA (${gpa.toFixed(1)}) needs academic recovery`);
    if (feeDelay > 10) drivers.push(`Fee payment delayed by ${feeDelay} days`);
    if (financial === "High") drivers.push("High self-reported financial stress");
    if (support === "No") drivers.push("Has not attended academic support sessions");
    if (drivers.length === 0) drivers.push("All key academic and engagement indicators are healthy");

    driversEl.innerHTML = drivers.map(item => `<li>${item}</li>`).join("");
}

document.getElementById("predictorForm").addEventListener("submit", evaluateRisk);
evaluateRisk();

/* ===== INTERVENTION BUTTONS ===== */

document.getElementById("assignMentorBtn").addEventListener("click", () => {
    showToast("Mentor assignment queue opened for 86 high-risk students.");
});

document.getElementById("scheduleCounselingBtn").addEventListener("click", () => {
    showToast("Counseling slots scheduled with department advisors.");
});

document.getElementById("sendAlertBtn").addEventListener("click", () => {
    showToast("Attendance threshold alerts dispatched to flagged students.");
});

/* ===== NOTIFICATIONS ===== */

const notifications = document.querySelectorAll(".notification-item");
const markAllRead = document.getElementById("markAllRead");
const notificationBell = document.getElementById("notificationBell");
const notificationCount = document.getElementById("notificationCount");

function updateNotificationCount() {
    const count = document.querySelectorAll(".notification-item.unread").length;
    notificationCount.textContent = count;
    notificationCount.style.display = count === 0 ? "none" : "flex";
}

notifications.forEach(item => {
    item.addEventListener("click", () => {
        item.classList.remove("unread");
        updateNotificationCount();
    });
});

markAllRead.addEventListener("click", () => {
    notifications.forEach(item => item.classList.remove("unread"));
    updateNotificationCount();
});

notificationBell.addEventListener("click", () => {
    document.getElementById("notifications").scrollIntoView({ behavior: "smooth" });
});

updateNotificationCount();

/* ===== SCROLL SPY NAVIGATION ===== */

const scrollSections = document.querySelectorAll(".main-content section[id]");
const scrollLinks = document.querySelectorAll(".sidebar nav a[href^='#']");

window.addEventListener("scroll", () => {
    let currentSection = "dashboard";

    scrollSections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        if (sectionTop <= 150) {
            currentSection = section.id;
        }
    });

    if (
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 5
    ) {
        currentSection = scrollSections[scrollSections.length - 1].id;
    }

    scrollLinks.forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === "#" + currentSection);
    });
});

