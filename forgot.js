document.getElementById("forgotForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let newPassword = document.getElementById("newPassword").value;
  let confirmPassword = document.getElementById("confirmPassword").value;
  let errorMsg = document.getElementById("errorMsg");

  errorMsg.textContent = "";

  if (newPassword === "" || confirmPassword === "") {
    errorMsg.textContent = "All fields are required";
    return;
  }

  if (newPassword === confirmPassword) {
    alert("Password reset successful!");
    window.location.href = "login.html";
  } else {
    errorMsg.textContent = "Passwords do not match";
  }
});
