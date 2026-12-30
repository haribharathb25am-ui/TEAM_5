lucide.createIcons();


const ctx = document.getElementById("performanceChart");

new Chart(ctx, {
    type: "line",

    data: {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],

        datasets: [
            {
                label: "Academic Marks",
                data: [58, 65, 62, 72, 76, 82],
                borderColor: "#7c3aed",
                backgroundColor: "rgba(124, 58, 237, 0.1)",
                fill: true,
                tension: 0.4,
                borderWidth: 3,
                pointRadius: 5
            },
            {
                label: "Attendance",
                data: [70, 75, 72, 80, 82, 88],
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
            legend: {
                position: "top"
            }
        },

        scales: {
            y: {
                min: 0,
                max: 100,
                ticks: {
                    callback: function(value) {
                        return value + "%";
                    }
                }
            }
        }
    }
});


const cgpaCtx = document.getElementById("cgpaChart");

new Chart(cgpaCtx, {
    type: "bar",

    data: {
        labels: ["Semester 1", "Semester 2", "Semester 3"],

        datasets: [{
            label: "CGPA",
            data: [7.10, 7.40, 7.85],
            backgroundColor: [
                "#c4b5fd",
                "#a78bfa",
                "#7c3aed"
            ],
            borderRadius: 8,
            barPercentage: 0.5
        }]
    },

    options: {
        responsive: true,
        maintainAspectRatio: false,

        plugins: {
            legend: {
                display: false
            }
        },

        scales: {
            y: {
                min: 0,
                max: 10
            }
        }
    }
});
const menuLinks = document.querySelectorAll(".sidebar nav a");

menuLinks.forEach(link => {
    link.addEventListener("click", function(event) {

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (!target) {
            event.preventDefault();
            return;
        }

        menuLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");
    });
});

/* ===== NOTIFICATION FUNCTIONALITY ===== */

const notifications = document.querySelectorAll(
    ".notification-item"
);

const markAllRead = document.getElementById(
    "markAllRead"
);

notifications.forEach(notification => {
    notification.addEventListener("click", () => {
        notification.classList.remove("unread");
    });
});

markAllRead.addEventListener("click", () => {
    notifications.forEach(notification => {
        notification.classList.remove("unread");
    });
});

/* ===== LIVE NOTIFICATION COUNT ===== */

const notificationBell = document.getElementById(
    "notificationBell"
);

const notificationCount = document.getElementById(
    "notificationCount"
);

function updateNotificationCount() {

    const count = document.querySelectorAll(
        ".notification-item.unread"
    ).length;

    notificationCount.textContent = count;

    notificationCount.style.display =
        count === 0 ? "none" : "flex";
}

notifications.forEach(notification => {
    notification.addEventListener("click", updateNotificationCount);
});

markAllRead.addEventListener("click", updateNotificationCount);

notificationBell.addEventListener("click", () => {

    document.getElementById("notifications").scrollIntoView({
        behavior: "smooth"
    });

});

updateNotificationCount();

/* ===== SCROLL SPY NAVIGATION ===== */

const scrollSections = document.querySelectorAll(
    ".main-content section[id]"
);

const scrollLinks = document.querySelectorAll(
    ".sidebar nav a"
);

window.addEventListener("scroll", () => {

    let currentSection = "dashboard";

    scrollSections.forEach(section => {

        const sectionTop =
            section.getBoundingClientRect().top;

        if (sectionTop <= 150) {
            currentSection = section.id;
        }

    });

    // Highlight last section at page bottom
    if (
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 5
    ) {
        currentSection =
            scrollSections[scrollSections.length - 1].id;
    }

    scrollLinks.forEach(link => {

        link.classList.toggle(
            "active",
            link.getAttribute("href") ===
            "#" + currentSection
        );

    });

});
/* ===== ACADEMIC SUPPORT BUTTONS ===== */

document.getElementById("viewResources")
.addEventListener("click", () => {
    alert("Learning resources coming soon!");
});

document.getElementById("viewAttendance")
.addEventListener("click", () => {
    document.getElementById("attendance")
    .scrollIntoView({ behavior: "smooth" });
});

document.getElementById("contactMentor")
.addEventListener("click", () => {
    alert("Mentor guidance coming soon!");
});