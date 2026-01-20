let captcha = "";

/* CAPTCHA */
function generateCaptcha() {
  captcha = Math.random().toString(36).substring(2, 8).toUpperCase();
  document.getElementById("captchaText").innerText = captcha;
}
generateCaptcha();

/* PHONE ONLY NUMBERS */
function onlyNumbers(input) {
  input.value = input.value.replace(/[^0-9]/g, '');
}

/* SHOW / HIDE PASSWORD */
function togglePassword(id, icon) {
  const input = document.getElementById(id);
  if (input.type === "password") {
    input.type = "text";
    icon.classList.replace("fa-eye", "fa-eye-slash");
  } else {
    input.type = "password";
    icon.classList.replace("fa-eye-slash", "fa-eye");
  }
}

/* SHOW INSTRUCTIONS */
function showMsg(id, msg) {
  document.getElementById(id).innerText = msg;
}

/* PASSWORD MATCH CHECK */
function checkPasswordMatch() {
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;
  const msg = document.getElementById("confirmMsg");

  if (confirmPassword === "") {
    msg.innerText = "";
  } else if (password !== confirmPassword) {
    msg.innerText = "❌ Passwords do not match";
    msg.className = "text-sm text-red-400";
  } else {
    msg.innerText = "✔ Passwords match";
    msg.className = "text-sm text-green-400";
  }
}

/* FORM VALIDATION */
function validateForm() {
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;
  const captchaInput = document.getElementById("captchaInput").value;
  const submitBtn = document.getElementById("submitBtn");

  const emailValid = email.includes("@");
  const phoneValid = phone.length === 10;
  const passwordValid = password.length >= 8;
  const passwordsMatch = password === confirmPassword;
  const captchaValid = captchaInput.toUpperCase() === captcha;

  if (emailValid && phoneValid && passwordValid && passwordsMatch && captchaValid) {
    submitBtn.disabled = false;
    submitBtn.classList.remove("bg-gray-500", "cursor-not-allowed");
    submitBtn.classList.add("bg-blue-600", "cursor-pointer");
  } else {
    submitBtn.disabled = true;
    submitBtn.classList.add("bg-gray-500", "cursor-not-allowed");
    submitBtn.classList.remove("bg-blue-600");
  }
}

/* REGISTER ACTION */
function handleRegister(event) {
  event.preventDefault(); // page reload stop
  document.getElementById("card").classList.add("hidden");
  document.getElementById("thankYou").classList.remove("hidden");
}