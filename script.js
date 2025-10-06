// ===================== AUTH & APP LOGIC =====================
document.addEventListener("DOMContentLoaded", () => {
  // ======== Common Elements ========
  const loginBtn = document.getElementById("loginBtn");
  const signupBtn = document.getElementById("signupBtn");
  const usernameInput = document.getElementById("username");
  const passwordInput = document.getElementById("password");
  const authMessage = document.getElementById("authMessage");
  const logoutBtn = document.getElementById("logoutBtn");
  const userDisplay = document.getElementById("userDisplay");

  // ======== Helper Functions ========
  const getUsers = () => JSON.parse(localStorage.getItem("users") || "{}");
  const saveUsers = (users) => localStorage.setItem("users", JSON.stringify(users));

  // ===================== LOGIN PAGE =====================
  if (loginBtn && signupBtn) {
    loginBtn.addEventListener("click", () => {
      const username = usernameInput.value.trim();
      const password = passwordInput.value.trim();
      const users = getUsers();

      if (users[username] && users[username] === password) {
        localStorage.setItem("loggedInUser", username);
        authMessage.style.color = "green";
        authMessage.textContent = "Login successful! Redirecting...";
        setTimeout(() => (window.location.href = "index.html"), 1000);
      } else {
        authMessage.style.color = "red";
        authMessage.textContent = "Invalid username or password.";
      }
    });

    signupBtn.addEventListener("click", () => {
      const username = usernameInput.value.trim();
      const password = passwordInput.value.trim();
      const users = getUsers();

      if (!username || !password) {
        authMessage.style.color = "red";
        authMessage.textContent = "Please fill in all fields.";
        return;
      }

      if (users[username]) {
        authMessage.style.color = "red";
        authMessage.textContent = "Username already exists.";
        return;
      }

      users[username] = password;
      saveUsers(users);
      localStorage.setItem("loggedInUser", username);
      authMessage.style.color = "green";
      authMessage.textContent = "Account created! Redirecting...";
      setTimeout(() => (window.location.href = "index.html"), 1000);
    });
  }

  // ===================== HOME PAGE =====================
  if (userDisplay) {
    const user = localStorage.getItem("loggedInUser");
    if (!user) {
      window.location.href = "login.html";
      return;
    }

    userDisplay.textContent = user;

    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => {
        localStorage.removeItem("loggedInUser");
        window.location.href = "login.html";
      });
    }

    // List of available courses
    const courses = [
      { id: 1, title: "HTML Basics", desc: "Learn the building blocks of web pages using HTML structure and tags." },
      { id: 2, title: "CSS Styling", desc: "Discover how to style web pages using colors, layouts, and modern CSS techniques." },
      { id: 3, title: "JavaScript Fundamentals", desc: "Understand the logic and interactivity that brings websites to life." }
    ];

    const progressData = JSON.parse(localStorage.getItem("progress") || "{}");
    const courseList = document.getElementById("courseList");

    if (courseList) {
      courseList.innerHTML = "";
      courses.forEach(course => {
        const div = document.createElement("div");
        div.className = "course";
        div.innerHTML = `
          <h3>${course.title}</h3>
          <p>${course.desc}</p>
          <div class="progress-bar">
            <div class="progress" style="width: ${progressData[course.id] || 0}%;"></div>
          </div>
          <small>Progress: ${progressData[course.id] || 0}%</small>
        `;
        div.addEventListener("click", () => {
          localStorage.setItem("currentCourse", JSON.stringify(course));
          window.location.href = "course.html";
        });
        courseList.appendChild(div);
      });
    }
  }

  // ===================== COURSE PAGE =====================
  if (window.location.pathname.includes("course.html")) {
    const course = JSON.parse(localStorage.getItem("currentCourse"));
    const user = localStorage.getItem("loggedInUser");

    if (!user) {
      window.location.href = "login.html";
      return;
    }

    if (!course) {
      window.location.href = "index.html";
      return;
    }

    document.getElementById("courseTitle").textContent = course.title;
    document.getElementById("courseDescription").textContent = course.desc;

    document.getElementById("lessons").innerHTML = `
      <p>Lesson 1: Introduction to ${course.title}</p>
      <p>Lesson 2: Deep dive into core concepts of ${course.title}</p>
      <p>Lesson 3: Practice exercises and examples for ${course.title}</p>
    `;

    document.getElementById("completeBtn").addEventListener("click", () => {
      const progressData = JSON.parse(localStorage.getItem("progress") || "{}");
      progressData[course.id] = 100;
      localStorage.setItem("progress", JSON.stringify(progressData));
      alert("🎉 Congratulations! You completed this course.");
      window.location.href = "index.html";
    });
  }
});
