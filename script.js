// Dynamic greeting in hero
const greetingEl = document.getElementById("greeting");
if (greetingEl) {
  const hour = new Date().getHours();
  if (hour < 12) greetingEl.textContent = "Good Morning";
  else if (hour < 17) greetingEl.textContent = "Good Afternoon";
  else greetingEl.textContent = "Good Evening";
}

// Theme persistence across pages
const themeBtn = document.getElementById("themeToggle");
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}
if (themeBtn) {
  themeBtn.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    themeBtn.textContent = isDark ? "☀️" : "🌙";
  });
}

// Code viewer page population
const codeTarget = document.getElementById("sourceCodeBlock");
if (codeTarget) {
  const params = new URLSearchParams(window.location.search);
  const proj = params.get("project") || "student_marks.py";
  const titleEl = document.getElementById("codeProjectTitle");
  if (titleEl) titleEl.textContent = `Source Code — ${proj}`;

  const snippets = {
    "student_marks.py": `# Sample C / Python mini-utility preview
def calculate_grade(avg):
    if avg >= 85:
        return "A"
    elif avg >= 70:
        return "B"
    return "C"

print("3rd Sem CSE Section B Utility Ready")`,
    "task_manager.js": `// Sample Task Manager helper
const tasks = [];
function addTask(title, dueDate) {
  tasks.push({ id: Date.now(), title, dueDate, done: false });
  return tasks;
}`,
  };
  codeTarget.textContent = snippets[proj] || snippets["student_marks.py"];
}

// Contact form submission feedback
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const status = document.getElementById("formStatus");
    status.textContent =
      "Thanks! Your message has been recorded locally for this demo.";
    contactForm.reset();
  });
}
