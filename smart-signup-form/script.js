const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const strengthBar = document.getElementById('strengthBar');
const emailError = document.getElementById('emailError');
const form = document.getElementById('signupForm');

// 1. Email Validation (Regex)
emailInput.addEventListener('input', () => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailInput.value)) {
        emailError.textContent = "Please enter a valid email address.";
        emailError.style.display = "block";
    } else {
        emailError.style.display = "none";
    }
});

// 2. Password Strength Logic
passwordInput.addEventListener('input', () => {
    const val = passwordInput.value;
    let strength = 0;

    if (val.length >= 8) strength += 25;
    if (/[A-Z]/.test(val)) strength += 25;
    if (/[0-9]/.test(val)) strength += 25;
    if (/[^A-Za-z0-9]/.test(val)) strength += 25;

    strengthBar.style.width = strength + "%";

    if (strength <= 25) {
        strengthBar.style.backgroundColor = "#e74c3c"; // Red
    } else if (strength <= 75) {
        strengthBar.style.backgroundColor = "#f1c40f"; // Yellow
    } else {
        strengthBar.style.backgroundColor = "#2ecc71"; // Green
    }
});

// 3. Form Submission
form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (strengthBar.style.width === "100%" && emailError.style.display === "none") {
        alert("Signup Successful!");
    } else {
        alert("Please ensure your password is strong and email is valid.");
    }
});