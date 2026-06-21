/* ===============================
   CONTACT FORM
=============================== */
const form = document.querySelector("form");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();
        alert("Message sent successfully 🚀");
    });
}


/* ===============================
   PROJECT MODAL SYSTEM
=============================== */
const projects = {
    hr: {
        title: "HR Management System",
        desc: "Complete HR dashboard for employees, attendance, payroll, and reports with a clean UI."
    },
    weather: {
        title: "Weather App",
        desc: "Real-time weather application using API for live temperature, humidity, and forecast."
    },
    calculator: {
        title: "Calculator App",
        desc: "Fast and responsive calculator built using JavaScript."
    },
    portfolio: {
        title: "Portfolio Website",
        desc: "Modern freelancer portfolio designed to attract clients and showcase skills."
    }
};

function openProject(key) {
    const modal = document.getElementById("projectModal");

    if (!modal || !projects[key]) return;

    document.getElementById("projectTitle").innerText = projects[key].title;
    document.getElementById("projectDesc").innerText = projects[key].desc;

    modal.style.display = "flex";
}

function closeProject() {
    const modal = document.getElementById("projectModal");
    if (modal) modal.style.display = "none";
}

window.onclick = function (event) {
    const modal = document.getElementById("projectModal");
    if (modal && event.target === modal) {
        modal.style.display = "none";
    }
};


/* ===============================
   LOADER SYSTEM (FIVERR STYLE)
=============================== */
function showLoader(event, link) {
    event.preventDefault();

    const loader = document.getElementById("loader");

    if (!loader) {
        window.location.href = link;
        return;
    }

    loader.style.display = "flex";

    setTimeout(() => {
        window.location.href = link;
    }, 1200);
}


/* ===============================
   HR WELCOME + REDIRECT SYSTEM
=============================== */
function openHR(event, link) {
    event.preventDefault();

    const welcome = document.getElementById("welcomeScreen");

    if (!welcome) {
        window.location.href = link;
        return;
    }

    // reset visibility
    welcome.style.display = "flex";

    // force browser paint BEFORE redirect
    requestAnimationFrame(() => {
        setTimeout(() => {
            window.location.href = link;
        }, 3000);
    });
}