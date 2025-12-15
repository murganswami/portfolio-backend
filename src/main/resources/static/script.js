const API_URL = "http://localhost:8080/api/skills";
const PROJECT_API = "http://localhost:8080/api/projects";

window.onload = () => {
    loadSkills();
    loadProjects();
};

// ================= SKILLS =================
function loadSkills() {
    fetch(API_URL)
        .then(res => res.json())
        .then(data => {
            const list = document.getElementById("skillList");
            list.innerHTML = "";
            data.forEach(s => {
                const div = document.createElement("div");
                div.className = "card";
                div.innerHTML = `<h3>${s.name}</h3><p>${s.level}</p>`;
                list.appendChild(div);
            });
        });
}

function addSkill() {
    fetch(API_URL, {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({
            name: name.value,
            level: level.value
        })
    }).then(loadSkills);
}

// ================= PROJECTS =================
function loadProjects() {
    fetch(PROJECT_API)
        .then(res => res.json())
        .then(data => {
            const list = document.getElementById("projectList");
            list.innerHTML = "";
            data.forEach(p => {
                const div = document.createElement("div");
                div.className = "project-card";
                div.innerHTML = `
                    <img src="/images/food-home.png">
                    <h4>${p.title}</h4>
                    <p>${p.description}</p>
                    <a href="${p.githubLink}" target="_blank">GitHub</a>
                `;
                list.appendChild(div);
            });
        });
}

function addProject() {
    fetch(PROJECT_API, {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({
            title: ptitle.value,
            description: pdesc.value,
            technologies: ptech.value,
            githubLink: pgithub.value
        })
    }).then(loadProjects);
}

// ================= DARK MODE =================
const toggle = document.getElementById("themeToggle");
toggle.onclick = () => {
    document.body.classList.toggle("dark");
};

const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();


// ===== SCROLL REVEAL =====
const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));


