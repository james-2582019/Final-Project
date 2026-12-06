const regForm = document.getElementById("reg-form");

const firstNameInput = document.getElementById("first-name");
const lastNameInput = document.getElementById("last-name");
const nimInput = document.getElementById("nim");
const phoneInput = document.getElementById("phone");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const togglePassBtn = document.getElementById("toggle-pass");

function setError(inputEl, errorId, message) {
  const errorEl = document.getElementById(errorId);
  if (message !== "") {
    inputEl.classList.remove("border-gray-300", "border-green-500");
    inputEl.classList.add("border-red-500", "bg-red-50");
    errorEl.textContent = message;
    errorEl.classList.remove("hidden");
    return false;
  } else {
    inputEl.classList.remove("border-red-500", "bg-red-50", "border-gray-300");
    inputEl.classList.add("border-green-500");
    errorEl.textContent = "";
    errorEl.classList.add("hidden");
    return true;
  }
}

if (togglePassBtn) {
  togglePassBtn.addEventListener("click", function () {
    if (passwordInput.type === "password") {
      passwordInput.type = "text";
      togglePassBtn.textContent = "Hide";
    } else {
      passwordInput.type = "password";
      togglePassBtn.textContent = "Show";
    }
  });
}

regForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const firstName = firstNameInput.value.trim();
  const lastName = lastNameInput.value.trim();
  const nim = nimInput.value.trim();
  const phone = phoneInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value;

  // 1. Validasi First Name (wajib, max 40 karakter)
  let errFirst = "";
  if (firstName === "") {
    errFirst = "First Name is required.";
  } else if (firstName.length > 40) {
    errFirst = "First Name maximum 40 characters.";
  }
  const validFirst = setError(firstNameInput, "err-first-name", errFirst);

  // 2. Validasi Last Name (wajib, max 40 karakter)
  let errLast = "";
  if (lastName === "") {
    errLast = "Last Name is required.";
  } else if (lastName.length > 40) {
    errLast = "Last Name maximum 40 characters.";
  }
  const validLast = setError(lastNameInput, "err-last-name", errLast);

  // 3. Validasi NIM (wajib, angka saja, max 7 digit)
  let errNim = "";
  if (nim === "") {
    errNim = "NIM is required.";
  } else if (!/^\d+$/.test(nim)) {
    errNim = "NIM must contain digits only.";
  } else if (nim.length > 7) {
    errNim = "NIM maximum 7 digits.";
  }
  const validNim = setError(nimInput, "err-nim", errNim);

  // 4. Validasi Phone Number (wajib, angka saja, max 15 digit)
  let errPhone = "";
  if (phone === "") {
    errPhone = "Phone Number is required.";
  } else if (!/^\d+$/.test(phone)) {
    errPhone = "Phone Number must contain digits only.";
  } else if (phone.length > 15) {
    errPhone = "Phone Number maximum 15 digits.";
  }
  const validPhone = setError(phoneInput, "err-phone", errPhone);

  // 5. Validasi Email (wajib, domain @unai.edu, local part huruf/angka/titik)
  let errEmail = "";
  const emailPattern = /^[a-zA-Z0-9]+(\.[a-zA-Z0-9]+)*@unai\.edu$/;
  if (email === "") {
    errEmail = "Email is required.";
  } else if (!emailPattern.test(email)) {
    errEmail = "Email must be valid and use @unai.edu domain.";
  }
  const validEmail = setError(emailInput, "err-email", errEmail);

  // 6. Validasi Password (8-16 karakter, huruf besar, huruf kecil, angka, tanpa simbol/spasi)
  let errPass = "";
  if (password === "") {
    errPass = "Password is required.";
  } else if (password.length < 8 || password.length > 16) {
    errPass = "Password must be 8 to 16 characters.";
  } else if (!/^[A-Za-z0-9]+$/.test(password)) {
    errPass = "Password cannot contain symbols or spaces.";
  } else if (!/[A-Z]/.test(password)) {
    errPass = "Password must include at least one uppercase letter.";
  } else if (!/[a-z]/.test(password)) {
    errPass = "Password must include at least one lowercase letter.";
  } else if (!/[0-9]/.test(password)) {
    errPass = "Password must include at least one number.";
  }
  const validPass = setError(passwordInput, "err-password", errPass);

  if (validFirst && validLast && validNim && validPhone && validEmail && validPass) {
    alert("Registration Successful");
  }
});