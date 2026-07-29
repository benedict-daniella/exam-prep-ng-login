// Get elements
const loginForm = document.getElementById("loginForm");
const email = document.getElementById("email");
const password = document.getElementById("password");
const emailError = document.getElementById("emailError");
const togglePassword = document.getElementById("togglePassword");

// Toggle password visibility
togglePassword.addEventListener("click", () => {
    if (password.type === "password") {
        password.type = "text";
        togglePassword.textContent = "🙈";
    } else {
        password.type = "password";
        togglePassword.textContent = "👁";
    }
});

// Validate email
function validateEmail(emailValue) {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(emailValue);
}

// Login form
loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    emailError.textContent = "";

    // Email validation
    if (!validateEmail(email.value.trim())) {
        emailError.textContent = "Email is incorrect!";
        email.focus();
        return;
    }

    // Password validation
    if (password.value.length < 6) {
        alert("Password must be at least 6 characters.");
        password.focus();
        return;
    }

    // Loading state
    const button = loginForm.querySelector("button");

    button.disabled = true;
    button.textContent = "Logging in...";

    // Simulate login request
    setTimeout(() => {
        window.location.href = "success.html";
    }, 2000);
});