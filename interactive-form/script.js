const form = document.getElementById('registrationForm');
const username = document.getElementById('username');
const email = document.getElementById('email');

form.addEventListener('submit', (e) => {
    e.preventDefault(); // Stop page reload
    
    let isValid = true;

    // Validate Username
    if (username.value.trim().length < 3) {
        showError('userError', 'Username must be at least 3 characters');
        isValid = false;
    } else {
        clearError('userError');
    }

    // Validate Email
    if (!email.value.includes('@')) {
        showError('emailError', 'Please enter a valid email address');
        isValid = false;
    } else {
        clearError('emailError');
    }

    // If all clear
    if (isValid) {
        document.getElementById('successMsg').innerText = "Form submitted successfully! 🎉";
        form.reset(); // Clear form fields
    }
});

function showError(id, message) {
    document.getElementById(id).innerText = message;
}

function clearError(id) {
    document.getElementById(id).innerText = '';
}