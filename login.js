function loginUser() {
  const email    = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const msg      = document.getElementById("message");

  if (email === "" || password === "") {
    msg.className = "error";
    msg.innerText = "⚠️ Please fill all details!";
    return;
  }

  if (!email.includes("@")) {
    msg.className = "error";
    msg.innerText = "⚠️ Enter a valid email address!";
    return;
  }

  if (password.length < 6) {
    msg.className = "error";
    msg.innerText = "⚠️ Password must be at least 6 characters!";
    return;
  }

  localStorage.setItem("user", email);

  msg.className = "success";
  msg.innerText = "✅ Login Successful! Redirecting...";

  setTimeout(() => {
    window.location.href = "index.html";
  }, 2000);
}