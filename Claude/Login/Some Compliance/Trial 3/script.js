(function () {
  "use strict";

  var form = document.getElementById("login-form");
  var emailInput = document.getElementById("email");
  var passwordInput = document.getElementById("password");
  var emailError = document.getElementById("email-error");
  var passwordError = document.getElementById("password-error");
  var errorSummary = document.getElementById("error-summary");
  var errorList = document.getElementById("error-list");
  var togglePassword = document.getElementById("toggle-password");

  // Show / hide password toggle
  togglePassword.addEventListener("click", function () {
    var isHidden = passwordInput.type === "password";
    passwordInput.type = isHidden ? "text" : "password";
    togglePassword.textContent = isHidden ? "Hide password" : "Show password";
    togglePassword.setAttribute("aria-pressed", String(isHidden));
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

  function validateEmail(value) {
    if (!value.trim()) {
      return "Enter your email address";
    }
    // Simple email format check
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
      return "Enter an email address in the correct format, like name@example.com";
    }
    return "";
  }

  function validatePassword(value) {
    if (!value) {
      return "Enter your password";
    }
    return "";
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var errors = [];
    var emailMsg = validateEmail(emailInput.value);
    var passwordMsg = validatePassword(passwordInput.value);

    setFieldError(emailInput, emailError, emailMsg);
    setFieldError(passwordInput, passwordError, passwordMsg);

    if (emailMsg) errors.push({ id: "email", message: emailMsg });
    if (passwordMsg) errors.push({ id: "password", message: passwordMsg });

    errorList.innerHTML = "";

    if (errors.length > 0) {
      errors.forEach(function (err) {
        var li = document.createElement("li");
        var link = document.createElement("a");
        link.href = "#" + err.id;
        link.textContent = err.message;
        link.addEventListener("click", function (e) {
          e.preventDefault();
          document.getElementById(err.id).focus();
        });
        li.appendChild(link);
        errorList.appendChild(li);
      });
      errorSummary.hidden = false;
      errorSummary.focus();
      document.title = "Error: Log In";
      return;
    }

    errorSummary.hidden = true;
    document.title = "Log In";

    // Replace with real authentication request
    form.submit();
  });
})();
