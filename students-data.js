// Frontend-only 3,000-student dataset & department summary (no backend)
(function () {
    const DEPARTMENTS_META = [
        { code: "CSE", name: "Computer Science", quota: 360, subjects: ["Data Structures", "Operating Systems", "DBMS", "Networks"], mentors: ["Dr. Kavita Rao", "Prof. Nikhil Verma"] },
        { code: "IT", name: "Information Technology", quota: 300, subjects: ["Algorithms", "Web Tech", "Java OOP", "Discrete Math"], mentors: ["Prof. Arjun Mehta", "Dr. Ritu Sen"] },
        { code: "AI&DS", name: "AI & Data Science", quota: 300, subjects: ["Machine Learning", "Statistics", "Python", "Big Data"], mentors: ["Dr. Sneha Iyer", "Prof. Aditya Joshi"] },
        { code: "AI&ML", name: "AI & Machine Learning", quota: 270, subjects: ["Linear Algebra", "Python Programming", "AI Foundations", "Probability"], mentors: ["Dr. Vikram Patel", "Prof. Pooja Desai"] },
        { code: "ECE", name: "Electronics & Communication", quota: 330, subjects: ["Signals", "VLSI Design", "Microcontrollers", "Analog Circuits"], mentors: ["Prof. Deepa Krishnan", "Dr. Manish Gupta"] },
        { code: "EEE", name: "Electrical & Electronics", quota: 270, subjects: ["Power Systems", "Control Systems", "Circuit Theory", "Electrical Machines"], mentors: ["Dr. Ramesh Nair", "Prof. Swati Sharma"] },
        { code: "MECH", name: "Mechanical", quota: 300, subjects: ["Thermodynamics", "Fluid Mechanics", "CAD", "Materials"], mentors: ["Prof. Rajesh Kulkarni", "Dr. Vivek Sinha"] },
        { code: "CIVIL", name: "Civil", quota: 270, subjects: ["Structural Analysis", "Geotechnical Engg", "Surveying", "Fluid Statics"], mentors: ["Prof. Anand Hegde", "Dr. Meenakshi Rao"] },
        { code: "BIO", name: "Biomedical", quota: 180, subjects: ["Bioinstrumentation", "Human Anatomy", "Biochemistry", "Biomechanics"], mentors: ["Dr. Nisha Kapoor", "Prof. Kiran Bhat"] },
        { code: "CHEM", name: "Chemical", quota: 420, subjects: ["Process Control", "Thermodynamics", "Reaction Engg", "Mass Transfer"], mentors: ["Prof. Suresh Babu", "Dr. Shalini Pillai"] }
    ];

    const FIRST_NAMES = [
        "Aarav", "Priya", "Rohan", "Ananya", "Karthik", "Meera", "Siddharth", "Divya",
        "Aditya", "Sneha", "Vikram", "Neha", "Arjun", "Pooja", "Rahul", "Kavya",
        "Varun", "Ishita", "Nikhil", "Tanvi", "Harsh", "Shreya", "Pranav", "Aishwarya",
        "Kiran", "Riya", "Manish", "Nandini", "Deepak", "Swati", "Akash", "Bhavna"
    ];

    const LAST_NAMES = [
        "Sharma", "Nair", "Verma", "Reddy", "Menon", "Joshi", "Das", "Krishnan",
        "Patel", "Iyer", "Gupta", "Kulkarni", "Mehta", "Rao", "Babu", "Desai",
        "Kapoor", "Sinha", "Hegde", "Pillai", "Chatterjee", "Malhotra", "Bhat", "Saxena"
    ];

    const FEATURED_STUDENTS = {
        STU101: {
            id: "STU101",
            name: "Aarav Sharma",
            department: "Computer Science",
            semester: "Semester 5",
            attendance: 68,
            gpa: "6.4 / 10",
            assignments: 62,
            risk: "High",
            mentor: "Dr. Kavita Rao",
            note: "Attendance dropped below 75%. Recommended weekly mentor counseling and lab catch-up.",
            monthlyAttendance: [82, 78, 74, 71, 66, 68],
            subjectScores: [
                { subject: "Data Structures", score: 58 },
                { subject: "Operating Systems", score: 62 },
                { subject: "DBMS", score: 70 },
                { subject: "Networks", score: 65 }
            ]
        },
        STU102: {
            id: "STU102",
            name: "Priya Nair",
            department: "Information Technology",
            semester: "Semester 4",
            attendance: 79,
            gpa: "7.3 / 10",
            assignments: 80,
            risk: "Medium",
            mentor: "Prof. Arjun Mehta",
            note: "Moderate quiz score decline in Data Structures. Schedule bi-weekly progress review.",
            monthlyAttendance: [85, 84, 81, 78, 77, 79],
            subjectScores: [
                { subject: "Algorithms", score: 71 },
                { subject: "Web Tech", score: 82 },
                { subject: "Java OOP", score: 76 },
                { subject: "Discrete Math", score: 68 }
            ]
        },
        STU103: {
            id: "STU103",
            name: "Rohan Verma",
            department: "AI & Data Science",
            semester: "Semester 6",
            attendance: 93,
            gpa: "8.9 / 10",
            assignments: 96,
            risk: "Low",
            mentor: "Dr. Sneha Iyer",
            note: "Consistent attendance and strong academic performance. Continue regular monitoring.",
            monthlyAttendance: [95, 94, 92, 93, 91, 93],
            subjectScores: [
                { subject: "Machine Learning", score: 91 },
                { subject: "Statistics", score: 89 },
                { subject: "Python", score: 94 },
                { subject: "Big Data", score: 87 }
            ]
        },
        STU104: {
            id: "STU104",
            name: "Ananya Reddy",
            department: "AI & Machine Learning",
            semester: "Semester 3",
            attendance: 64,
            gpa: "5.9 / 10",
            assignments: 55,
            risk: "High",
            mentor: "Dr. Vikram Patel",
            note: "Missed 3 consecutive assessments. Immediate academic support plan advised.",
            monthlyAttendance: [79, 74, 70, 66, 62, 64],
            subjectScores: [
                { subject: "Linear Algebra", score: 52 },
                { subject: "Python Programming", score: 61 },
                { subject: "AI Foundations", score: 58 },
                { subject: "Probability", score: 54 }
            ]
        },
        STU105: {
            id: "STU105",
            name: "Karthik Menon",
            department: "Electronics & Communication",
            semester: "Semester 5",
            attendance: 81,
            gpa: "7.6 / 10",
            assignments: 84,
            risk: "Medium",
            mentor: "Prof. Deepa Krishnan",
            note: "Needs extra practice sessions for Signal Processing before mid-semester exams.",
            monthlyAttendance: [86, 84, 83, 80, 79, 81],
            subjectScores: [
                { subject: "Signals", score: 69 },
                { subject: "VLSI Design", score: 78 },
                { subject: "Microcontrollers", score: 82 },
                { subject: "Analog Circuits", score: 74 }
            ]
        },
        STU106: {
            id: "STU106",
            name: "Meera Joshi",
            department: "Mechanical",
            semester: "Semester 4",
            attendance: 91,
            gpa: "8.4 / 10",
            assignments: 90,
            risk: "Low",
            mentor: "Prof. Rajesh Kulkarni",
            note: "Strong lab participation and consistent coursework submission.",
            monthlyAttendance: [92, 90, 91, 89, 92, 91],
            subjectScores: [
                { subject: "Thermodynamics", score: 84 },
                { subject: "Fluid Mechanics", score: 81 },
                { subject: "CAD", score: 90 },
                { subject: "Materials", score: 83 }
            ]
        },
        STU107: {
            id: "STU107",
            name: "Siddharth Das",
            department: "Biomedical",
            semester: "Semester 2",
            attendance: 69,
            gpa: "6.1 / 10",
            assignments: 60,
            risk: "High",
            mentor: "Dr. Nisha Kapoor",
            note: "Struggling with Anatomy & Bioinstrumentation labs; assigned peer tutor.",
            monthlyAttendance: [78, 75, 72, 70, 67, 69],
            subjectScores: [
                { subject: "Bioinstrumentation", score: 57 },
                { subject: "Human Anatomy", score: 60 },
                { subject: "Biochemistry", score: 64 },
                { subject: "Biomechanics", score: 59 }
            ]
        },
        STU108: {
            id: "STU108",
            name: "Divya Krishnan",
            department: "Chemical",
            semester: "Semester 6",
            attendance: 89,
            gpa: "8.2 / 10",
            assignments: 88,
            risk: "Low",
            mentor: "Prof. Suresh Babu",
            note: "Steady progress across core chemical engineering subjects.",
            monthlyAttendance: [90, 89, 88, 90, 87, 89],
            subjectScores: [
                { subject: "Process Control", score: 83 },
                { subject: "Thermodynamics", score: 80 },
                { subject: "Reaction Engg", score: 85 },
                { subject: "Mass Transfer", score: 79 }
            ]
        }
    };

    // Simple deterministic PRNG so numbers stay consistent across refreshes
    let seed = 2026;
    function nextRand() {
        seed = (seed * 1664525 + 1013904223) % 4294967296;
        return seed / 4294967296;
    }

    function randInt(min, max) {
        return Math.floor(nextRand() * (max - min + 1)) + min;
    }

    // Build department pool totaling 3,000 students
    const deptPool = [];
    DEPARTMENTS_META.forEach(function (dept) {
        for (let i = 0; i < dept.quota; i++) {
            deptPool.push(dept);
        }
    });

    Object.keys(FEATURED_STUDENTS).forEach(function (sid) {
        const deptName = FEATURED_STUDENTS[sid].department;
        const idx = deptPool.findIndex(function (d) { return d.name === deptName; });
        if (idx !== -1) deptPool.splice(idx, 1);
    });

    // Deterministic shuffle
    for (let i = deptPool.length - 1; i > 0; i--) {
        const j = Math.floor(nextRand() * (i + 1));
        const tmp = deptPool[i];
        deptPool[i] = deptPool[j];
        deptPool[j] = tmp;
    }

    const studentsDb = {};
    const deptStatsMap = {};
    DEPARTMENTS_META.forEach(function (d) {
        deptStatsMap[d.name] = {
            code: d.code,
            name: d.name,
            total_students: 0,
            high_risk: 0,
            medium_risk: 0,
            low_risk: 0
        };
    });

    let poolIdx = 0;
    let totalAttendance = 0;
    let highCount = 0;
    let mediumCount = 0;
    let lowCount = 0;

    for (let num = 101; num <= 3100; num++) {
        const sid = "STU" + num;
        let student;

        if (FEATURED_STUDENTS[sid]) {
            student = FEATURED_STUDENTS[sid];
        } else {
            const dept = deptPool[poolIdx++];
            const first = FIRST_NAMES[(num * 7 + randInt(0, 31)) % FIRST_NAMES.length];
            const last = LAST_NAMES[(num * 11 + randInt(0, 23)) % LAST_NAMES.length];
            const semester = "Semester " + randInt(1, 8);
            const mentor = dept.mentors[num % dept.mentors.length];
            const roll = nextRand();

            let risk, attendance, gpaVal, assignments, note;
            if (roll < 0.17) {
                risk = "High";
                attendance = randInt(52, 73);
                gpaVal = (4.9 + nextRand() * 1.6).toFixed(1);
                assignments = randInt(45, 68);
                note = "Low attendance (" + attendance + "%) in " + dept.name + ". Schedule priority mentor check-in.";
            } else if (roll < 0.46) {
                risk = "Medium";
                attendance = randInt(74, 83);
                gpaVal = (6.6 + nextRand() * 1.2).toFixed(1);
                assignments = randInt(69, 84);
                note = "Moderate academic drift in " + dept.subjects[0] + ". Recommend bi-weekly progress review.";
            } else {
                risk = "Low";
                attendance = randInt(84, 98);
                gpaVal = (7.9 + nextRand() * 1.8).toFixed(1);
                assignments = randInt(85, 99);
                note = "On track with consistent attendance and coursework completion.";
            }

            const monthlyAttendance = [];
            for (let m = 0; m < 5; m++) {
                monthlyAttendance.push(Math.max(40, Math.min(100, attendance + randInt(-5, 7))));
            }
            monthlyAttendance.push(attendance);

            const baseScore = Math.round(parseFloat(gpaVal) * 10);
            const subjectScores = dept.subjects.map(function (subj) {
                return {
                    subject: subj,
                    score: Math.max(35, Math.min(99, baseScore + randInt(-9, 8)))
                };
            });

            student = {
                id: sid,
                name: first + " " + last,
                department: dept.name,
                semester: semester,
                attendance: attendance,
                gpa: gpaVal + " / 10",
                assignments: assignments,
                risk: risk,
                mentor: mentor,
                note: note,
                monthlyAttendance: monthlyAttendance,
                subjectScores: subjectScores
            };
        }

        studentsDb[sid] = student;
        totalAttendance += student.attendance;
        const stat = deptStatsMap[student.department];
        stat.total_students += 1;
        if (student.risk === "High") {
            stat.high_risk += 1;
            highCount += 1;
        } else if (student.risk === "Medium") {
            stat.medium_risk += 1;
            mediumCount += 1;
        } else {
            stat.low_risk += 1;
            lowCount += 1;
        }
    }

    const departments = DEPARTMENTS_META.map(function (d) {
        const s = deptStatsMap[d.name];
        const highPct = s.total_students ? s.high_risk / s.total_students : 0;
        s.risk_status = highPct >= 0.17 ? "High" : "Medium";
        return s;
    });

    window.STUDENTS_DB = studentsDb;
    window.OVERVIEW_DATA = {
        summary: {
            totalStudents: 3000,
            highRisk: highCount,
            mediumRisk: mediumCount,
            lowRisk: lowCount,
            avgAttendance: Math.round(totalAttendance / 3000) + "%",
            retentionRate: "96%",
            departmentCount: departments.length,
            supportPlans: highCount
        },
        departments: departments
    };
})();
