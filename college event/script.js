// script.js

function filterEvents(category) {
    const events = document.querySelectorAll('.event');
    events.forEach(event => {
        if (category === 'all' || event.dataset.category === category) {
            event.style.display = 'block';
        } else {
            event.style.display = 'none';
        }
    });
}

function showRegistration(eventName, price) {
    document.getElementById('registrationForm').style.display = 'block';
    document.getElementById('eventName').value = eventName;
    document.getElementById('eventPrice').value = price;
}

function processPayment(e) {
    e.preventDefault();
    const form = document.getElementById('regForm');
    const name = form.name.value;
    const email = form.email.value;
    const eventName = form.eventName.value;
    const price = form.eventPrice.value;
    alert(`Thank you, ${name}! You have registered for "${eventName}". Payment of ₹${price} is successful.`);
    form.reset();
    document.getElementById('registrationForm').style.display = 'none';
}
// Get role from localStorage
  const role = localStorage.getItem("role");

  if (role) {
    // Show a welcome message
    const container = document.querySelector(".container");
    const welcomeMsg = document.createElement("h3");
    welcomeMsg.textContent = `Welcome, ${role}! 🎉`;
    welcomeMsg.style.color = "#0d47a1";
    container.prepend(welcomeMsg);
  }

  let selectedRole = "";

  const adminBtn = document.getElementById("adminBtn");
  const studentBtn = document.getElementById("studentBtn");

  adminBtn.addEventListener("click", () => {
    selectedRole = "Admin";
    adminBtn.classList.add("active");
    studentBtn.classList.remove("active");
  });

  studentBtn.addEventListener("click", () => {
    selectedRole = "Student";
    studentBtn.classList.add("active");
    adminBtn.classList.remove("active");
  });

  document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (!selectedRole) {
      alert("Please select a role (Admin or Student).");
      return;
    }

    // ✅ Simple Dummy Validation
    if (
      (selectedRole === "Admin" && email === "admin@college.com" && password === "admin123") ||
      (selectedRole === "Student" && email === "student@college.com" && password === "student123")
    ) {
      // Save role in localStorage so we can use it on index.html
      localStorage.setItem("role", selectedRole);

      alert(`Welcome ${selectedRole}! Redirecting to Home...`);
      window.location.href = "index.html"; // ✅ Redirect to Home Page
    } else {
      alert("Invalid credentials!");
    }
  });