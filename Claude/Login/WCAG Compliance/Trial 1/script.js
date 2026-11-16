/* ==========================================================
   Login form behavior — WCAG 2.1 considerations:
   - Errors identified in text and linked to fields (3.3.1, 3.3.3)
   - aria-invalid / aria-describedby expose errors to AT (4.1.2)
   - Error summary receives focus so it is announced (4.1.3)
   - Show/hide password via accessible toggle button (4.1.2)
   ========================================================== */

(function () {
  "use strict";

  var form = document.getElementById("login-form");
  var emailInput = document.getElementById("email");
  var passwordInput = document.getElementById("password");
  var emailError = document.getElementById("email-error");
  var passwordError = document.getElementById("password-error");
  var errorSummary = document.getElementById("error-summary");
  var errorList = document.getElementById("error-list");
  var formStatus = document.getElementById("form-status");
  var togglePassword = document.getElementById("toggle-password");

  var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  /* ---------- Show / hide password ---------- */
  togglePassword.addEventListener("click", function () {
    var isHidden = passwordInput.type === "password";
    passwordInput.type = isHidden ? "text" : "password";
    togglePassword.setAttribute("aria-pressed", String(isHidden));
    togglePassword.textContent = isHidden ? "Hide password" : "Show password";
  });

  /* ---------- Helpers ---------- */
  function setFieldError(input, errorEl, baseDescribedBy, message) {
    errorEl.textContent = message;
    errorEl.hidden = false;
    input.setAttribute("aria-invalid", "true");
    input.setAttribute(
      "aria-describedby",
      (baseDescribedBy ? baseDescribedBy + " " : "") + errorEl.id
    );
  }

  function clearFieldError(input, errorEl, baseDescribedBy) {
    errorEl.textContent = "";
    errorEl.hidden = true;
    input.removeAttribute("aria-invalid");
    if (baseDescribedBy) {
      input.setAttribute("aria-describedby", baseDescribedBy);
    } else {
      input.removeAttribute("aria-describedby");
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

  function buildSummary(errors) {
    errorList.innerHTML = "";
    errors.forEach(function (err) {
      var li = document.createElement("li");
      var link = document.createElement("a");
      link.href = "#" + err.fieldId;
      link.textContent = err.message;
      link.addEventListener("click", function (event) {
        event.preventDefault();
        document.getElementById(err.fieldId).focus();
      });
      li.appendChild(link);
      errorList.appendChild(li);
    });
    errorSummary.hidden = false;
    errorSummary.focus();
  }

  function hideSummary() {
    errorList.innerHTML = "";
    errorSummary.hidden = true;
  }

  /* ---------- Clear an individual error once the user fixes it ---------- */
  emailInput.addEventListener("input", function () {
    if (emailInput.getAttribute("aria-invalid") === "true" && validateEmail() === "") {
      clearFieldError(emailInput, emailError, "email-hint");
    }
  });

  passwordInput.addEventListener("input", function () {
    if (passwordInput.getAttribute("aria-invalid") === "true" && validatePassword() === "") {
      clearFieldError(passwordInput, passwordError, "");
    }
  });

  /* ---------- Submit ---------- */
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    formStatus.textContent = "";

    var errors = [];

    var emailMessage = validateEmail();
    if (emailMessage) {
      setFieldError(emailInput, emailError, "email-hint", emailMessage);
      errors.push({ fieldId: "email", message: emailMessage });
    } else {
      clearFieldError(emailInput, emailError, "email-hint");
    }

    var passwordMessage = validatePassword();
    if (passwordMessage) {
      setFieldError(passwordInput, passwordError, "", passwordMessage);
      errors.push({ fieldId: "password", message: passwordMessage });
    } else {
      clearFieldError(passwordInput, passwordError, "");
    }

    if (errors.length > 0) {
      buildSummary(errors);
      return;
    }

    hideSummary();

    // Placeholder for real authentication. Replace with a request to your server.
    formStatus.textContent = "Logging you in…";
  });
})();
