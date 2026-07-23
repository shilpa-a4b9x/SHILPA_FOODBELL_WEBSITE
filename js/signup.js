/* ===================================================
   FOODBELL - signup.js
   Handles validation + submission for the sign up form.
   Accounts are kept in memory for this session (this is a
   front-end demo with no backend/database attached).
=================================================== */

const foodbellAccounts = [];

function validateField(input, condition, errorId){
    const group = input.closest('.form-group');
    const isValid = condition;

    group.classList.toggle('has-error', !isValid);
    input.classList.toggle('invalid', !isValid);

    return isValid;
}

function initSignupForm(){
    const form = document.getElementById('signupForm');
    if(!form) return;

    const nameInput = document.getElementById('fullName');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const passwordInput = document.getElementById('password');
    const successBox = document.getElementById('signupSuccess');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const emailPattern = /^[^\s@]+@(gmail\.com|email\.com)$/i;
        const phonePattern = /^[0-9]{10}$/;

        // reset the email error message back to the default before re-checking,
        // in case a previous "already registered" message overwrote it
        emailInput.closest('.form-group').querySelector('.error-text').textContent = 'Only @gmail.com or @email.com addresses are accepted';

        const validName = validateField(nameInput, nameInput.value.trim().length >= 3);
        const validEmail = validateField(emailInput, emailPattern.test(emailInput.value.trim()));
        const validPhone = validateField(phoneInput, phonePattern.test(phoneInput.value.trim()));
        const validPassword = validateField(passwordInput, passwordInput.value.length >= 6);

        if(!(validName && validEmail && validPhone && validPassword)){
            showToast('Please fix the highlighted fields');
            return;
        }

        const emailExists = foodbellAccounts.some(acc => acc.email === emailInput.value.trim().toLowerCase());

        if(emailExists){
            validateField(emailInput, false);
            emailInput.closest('.form-group').querySelector('.error-text').textContent = 'An account with this email already exists';
            showToast('That email is already registered');
            return;
        }

        foodbellAccounts.push({
            name: nameInput.value.trim(),
            email: emailInput.value.trim().toLowerCase(),
            phone: phoneInput.value.trim()
        });

        form.style.display = 'none';
        successBox.classList.add('show');
        successBox.querySelector('.welcome-name').textContent = nameInput.value.trim().split(' ')[0];

        showToast('Account created successfully 🎉');
    });

    // clear individual field errors as the person types
    [nameInput, emailInput, phoneInput, passwordInput].forEach(input => {
        input.addEventListener('input', () => {
            input.closest('.form-group').classList.remove('has-error');
            input.classList.remove('invalid');
        });
    });
}

document.addEventListener('DOMContentLoaded', initSignupForm);
