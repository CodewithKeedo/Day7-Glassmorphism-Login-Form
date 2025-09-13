const togglePassword = document.getElementById('togglePassword');
const passwordInput = document.getElementById('password');
const form = document.getElementById('form');
const emailInput = document.getElementById('email');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');


// Regex patterns
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex = /^.{8,}$/; // at least 8 characters


// Clear errors initially
document.querySelectorAll('.error').forEach(error => error.textContent = '');


// Form validation
form.addEventListener('submit', e => {
e.preventDefault();


!emailRegex.test(emailInput.value.trim())
? emailError.textContent = 'Enter a valid email address'
: emailError.textContent = '';


!passwordRegex.test(passwordInput.value.trim())
? passwordError.textContent = 'Password must be at least 8 characters'
: passwordError.textContent = '';


if (emailRegex.test(emailInput.value.trim()) && passwordRegex.test(passwordInput.value.trim())) {
alert('Form submitted successfully!');
form.reset();
}
});


// Password toggle
togglePassword.addEventListener('click', () => {
const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
passwordInput.setAttribute('type', type);
togglePassword.textContent = type === 'password' ? 'Show' : 'Hide';
});


// Hamburger menu toggle
const hamburger = document.getElementById('hamburger');
const menu = document.getElementById('menu');


hamburger.addEventListener('click', () => {
menu.classList.toggle('show');
hamburger.classList.toggle('active');
});