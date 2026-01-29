const container = document.getElementById("container");
const registerBtn = document.getElementById("register");
const loginBtnSwitch = document.getElementById("login");

registerBtn.onclick = () => container.classList.add("right-panel-active");
loginBtnSwitch.onclick = () => container.classList.remove("right-panel-active");

// Backend API
const API = "http://localhost:5000/api/auth";

// LOGIN
document.getElementById("loginBtn").addEventListener("click", async (e) => {
  e.preventDefault();

  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  try {
    const res = await fetch(`${API}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (res.ok && data.success) {
      alert("Login successful");
      window.location.href = "home.html";
    } else {
      alert(data.message || "Invalid login");
    }
  } catch (err) {
    alert("Backend not running");
  }
});

// REGISTER
document.getElementById("registerBtn").addEventListener("click", async (e) => {
  e.preventDefault();

  const name = document.getElementById("Name").value;
  const email = document.getElementById("Email").value;
  const password = document.getElementById("Password").value;

  try {
    const res = await fetch(`${API}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password })
    });

    const data = await res.json();

    if (res.ok) {
      alert("Registration successful, please login");
      container.classList.remove("right-panel-active");
    } else {
      alert(data.message);
    }
  } catch (err) {
    alert("Server error");
  }
});
