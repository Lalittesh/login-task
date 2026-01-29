document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let username = document.getElementById("username").value.trim();
  let password = document.getElementById("password").value.trim();

  let userError = document.getElementById("userError");
  let passError = document.getElementById("passError");

  userError.textContent = "";
  passError.textContent = "";

  let isValid = true;

  if (username === "") {
    userError.textContent = "Username is required";
    isValid = false;
  }

  if (password === "") {
    passError.textContent = "Password is required";
    isValid = false;
  }

  if (isValid) {
    alert("Login successful!");
  }
});
