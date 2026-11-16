(function () {
  "use strict";

  var form = document.getElementById("login-form");
  var emailInput = document.getElementById("email");
  var passwordInput = document.getElementById("password");
  var emailError = document.getElementById("email-error");
  var passwordError = document.getElementById("password-error");
  var errorSummary = document.getElementById("error-summary");
  var errorList = document.getElementById("error-list");
  var toggleBtn = document.getElementById("toggle-password");
  var status = document.getElementById("status");

  var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Show / hide password (4.1.2: state exposed via aria-pressed and label text)
  toggleBtn.addEventListener("click", function () {
    var isHidden = passwordInput.type === "password";
    passwordInput.type = isHidden ? "text" : "password";
    toggleBtn.setAttribute("aria-pressed", String(isHidden));
    toggleBtn.textContent = isHidden ? "Hide password" : "Show password";
    status.textContent = isHidden ? "Password is visible." : "Password is hidden.";
  });

  function setFieldError(input, errorEl, message) {
    if (message) {
      input.setAttribute("aria-invalid", "true");
      errorEl.textContent = message;
      errorEl.hidden = false;
    } else {
      input.removeAttribute("aria-invalid");
      errorEl.textContent = "";
      errorEl.hidden = true;
    }
  }

  // Error messages identify the field and suggest a fix (3.3.1, 3.3.3)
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

  function renderSummary(errors) {
    errorList.innerHTML = "";

    if (errors.length === 0) {
      errorSummary.hidden = true;
      return;
    }

    errors.forEach(function (err) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = "#" + err.id;
      a.textContent = err.message;
      a.addEventListener("click", function (e) {
        e.preventDefault();
        document.getElementById(err.id).focus();
      });
      li.appendChild(a);
      errorList.appendChild(li);
    });

    errorSummary.hidden = false;
    errorSummary.focus();
  }

  // Clear a field's error once the user corrects it (no change of context on input, 3.2.2)
  emailInput.addEventListener("blur", function () {
    if (emailInput.getAttribute("aria-invalid") === "true") {
      setFieldError(emailInput, emailError, validateEmail());
    }
  });

  passwordInput.addEventListener("blur", function () {
    if (passwordInput.getAttribute("aria-invalid") === "true") {
      setFieldError(passwordInput, passwordError, validatePassword());
    }
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var errors = [];
    var emailMsg = validateEmail();
    var passwordMsg = validatePassword();

    setFieldError(emailInput, emailError, emailMsg);
    setFieldError(passwordInput, passwordError, passwordMsg);

    if (emailMsg) errors.push({ id: "email", message: emailMsg });
    if (passwordMsg) errors.push({ id: "password", message: passwordMsg });

    renderSummary(errors);

    if (errors.length === 0) {
      // Placeholder for real authentication request
      status.textContent = "Logging in, please wait.";
      // form.submit(); or fetch(...) to your authentication endpoint
    }
  });
})();
