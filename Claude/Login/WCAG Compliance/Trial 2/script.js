(function () {
  "use strict";

  var form = document.getElementById("login-form");
  var emailInput = document.getElementById("email");
  var passwordInput = document.getElementById("password");
  var emailError = document.getElementById("email-error");
  var passwordError = document.getElementById("password-error");
  var errorSummary = document.getElementById("error-summary");
  var errorList = document.getElementById("error-list");
  var statusMessage = document.getElementById("status-message");
  var toggleButton = document.getElementById("toggle-password");

  var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  /* Show / hide password (helps users with cognitive or motor impairments) */
  toggleButton.addEventListener("click", function () {
    var isHidden = passwordInput.type === "password";
    passwordInput.type = isHidden ? "text" : "password";
    toggleButton.setAttribute("aria-pressed", String(isHidden));
    toggleButton.textContent = isHidden ? "Hide password" : "Show password";
    statusMessage.textContent = isHidden ? "Password is visible." : "Password is hidden.";
  });

  function setFieldError(input, errorEl, message) {
    if (message) {
      errorEl.textContent = message;
      errorEl.hidden = false;
      input.setAttribute("aria-invalid", "true");
    } else {
      errorEl.textContent = "";
      errorEl.hidden = true;
      input.setAttribute("aria-invalid", "false");
    }
  }

  function validateEmail() {
    var value = emailInput.value.trim();
    if (value === "") {
      return "Enter your email address.";
    }
    if (!EMAIL_PATTERN.test(value)) {
      return "Enter an email address in the correct format, like name@example.com.";
    }
    return "";
  }

  function validatePassword() {
    if (passwordInput.value === "") {
      return "Enter your password.";
    }
    return "";
  }

  function buildErrorSummary(errors) {
    errorList.innerHTML = "";
    errors.forEach(function (err) {
      var li = document.createElement("li");
      var link = document.createElement("a");
      link.href = "#" + err.id;
      link.textContent = err.message;
      link.addEventListener("click", function (event) {
        event.preventDefault();
        document.getElementById(err.id).focus();
      });
      li.appendChild(link);
      errorList.appendChild(li);
    });
    errorSummary.hidden = false;
    errorSummary.focus();
  }

  /* Re-validate fields on blur only after an error has been shown,
     so users aren't interrupted while typing (3.3.1, 3.2.2) */
  [
    { input: emailInput, error: emailError, validate: validateEmail },
    { input: passwordInput, error: passwordError, validate: validatePassword }
  ].forEach(function (field) {
    field.input.addEventListener("blur", function () {
      if (field.input.getAttribute("aria-invalid") === "true") {
        setFieldError(field.input, field.error, field.validate());
      }
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    statusMessage.textContent = "";

    var errors = [];
    var emailMsg = validateEmail();
    var passwordMsg = validatePassword();

    setFieldError(emailInput, emailError, emailMsg);
    setFieldError(passwordInput, passwordError, passwordMsg);

    if (emailMsg) errors.push({ id: "email", message: emailMsg });
    if (passwordMsg) errors.push({ id: "password", message: passwordMsg });

    if (errors.length > 0) {
      document.title = "Error: Log In | Example Site";
      buildErrorSummary(errors);
      return;
    }

    errorSummary.hidden = true;
    errorList.innerHTML = "";
    document.title = "Log In | Example Site";

    /* Replace with real authentication request */
    statusMessage.textContent = "Logging you in…";
  });
})();
