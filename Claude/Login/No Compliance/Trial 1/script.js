document.getElementById("loginForm").addEventListener("submit", function (event) {
  event.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  if (!email || !password) {
    alert("Please enter both email and password.");
    return;
  }

  // Replace this with a real authentication request to your backend.
  console.log("Logging in with:", { email });
  alert("Login submitted for " + email);
});
