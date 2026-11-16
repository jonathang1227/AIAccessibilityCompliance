document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("loginForm");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const emailError = document.getElementById("emailError");
  const passwordError = document.getElementById("passwordError");

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setError(input, errorEl, message) {
    errorEl.textContent = message;
    input.classList.toggle("invalid", message !== "");
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    let valid = true;
    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if (email === "") {
      setError(emailInput, emailError, "Email is required.");
      valid = false;
    } else if (!emailPattern.test(email)) {
      setError(emailInput, emailError, "Please enter a valid email address.");
      valid = false;
    } else {
      setError(emailInput, emailError, "");
    }

    if (password === "") {
      setError(passwordInput, passwordError, "Password is required.");
      valid = false;
    } else {
      setError(passwordInput, passwordError, "");
    }

    if (valid) {
      // Replace this with a real authentication request to your backend.
      alert("Logging in as " + email);
    }
  });
});
