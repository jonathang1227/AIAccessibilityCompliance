(function () {
  "use strict";

  var form = document.getElementById("login-form");
  var emailInput = document.getElementById("email");
  var passwordInput = document.getElementById("password");
  var emailError = document.getElementById("email-error");
  var passwordError = document.getElementById("password-error");
  var errorSummary = document.getElementById("error-summary");
  var errorList = document.getElementById("error-list");
  var toggleButton = document.getElementById("toggle-password");
  var formStatus = document.getElementById("form-status");

  var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Show / hide password toggle
  toggleButton.addEventListener("click", function () {
    var isHidden = passwordInput.type === "password";
    passwordInput.type = isHidden ? "text" : "password";
    toggleButton.setAttribute("aria-pressed", String(isHidden));
    toggleButton.innerHTML = (isHidden ? "Hide" : "Show") +
      '<span class="visually-hidden"> password</span>';
  });

  function setFieldError(input, errorEl, message) {
    if (message) {
      errorEl.textContent = message;
      errorEl.hidden = false;
      input.setAttribute("aria-invalid", "true");
    } else {
      errorEl.textContent = "";
      errorEl.hidden = true;
      input.removeAttribute("aria-invalid");
    }
  }

  function validateEmail() {
    var value = emailInput.value.trim();
    if (!value) {
      return "Enter your email address.";
    }
    if (!EMAIL_PATTERN.test(value)) {
      return "Enter an email address in the correct format, like name@example.com.";
    }
    return "";
  }

  function validatePassword() {
    if (!passwordInput.value) {
      return "Enter your password.";
    }
    return "";
  }

  function renderErrorSummary(errors) {
    errorList.innerHTML = "";

    if (errors.length === 0) {
      errorSummary.hidden = true;
      return;
    }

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

  // Clear a field's error once the user corrects it
  emailInput.addEventListener("blur", function () {
    if (emailInput.getAttribute("aria-invalid") === "true") {
      setFieldError(emailInput, emailError, validateEmail());
    }
  });

  passwordInput.addEventListener("input", function () {
    if (passwordInput.getAttribute("aria-invalid") === "true") {
      setFieldError(passwordInput, passwordError, validatePassword());
    }
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    formStatus.textContent = "";

    var errors = [];
    var emailMsg = validateEmail();
    var passwordMsg = validatePassword();

    setFieldError(emailInput, emailError, emailMsg);
    setFieldError(passwordInput, passwordError, passwordMsg);

    if (emailMsg) errors.push({ id: "email", message: emailMsg });
    if (passwordMsg) errors.push({ id: "password", message: passwordMsg });

    renderErrorSummary(errors);

    if (errors.length === 0) {
      // Placeholder for real authentication request
      formStatus.textContent = "Logging you in…";
    }
  });
})();
