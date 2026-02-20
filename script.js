// Authentication UI Application
class AuthApp {
    constructor() {
        this.initElements();
        this.setupEventListeners();
    }

    initElements() {
        this.forms = document.querySelectorAll('.auth-form');
        this.successMessage = document.getElementById('success-message');
        this.errorMessage = document.getElementById('error-message');
        this.strengthBar = document.getElementById('strength-bar');
        this.strengthText = document.getElementById('strength-text');
    }

    setupEventListeners() {
        // Password strength indicator
        const passwordInput = document.getElementById('signup-password');
        if (passwordInput) {
            passwordInput.addEventListener('input', (e) => this.updatePasswordStrength(e.target.value));
        }

        // OTP auto-focus
        const otpInputs = document.querySelectorAll('.otp-input');
        otpInputs.forEach((input, index) => {
            input.addEventListener('input', (e) => {
                if (e.target.value && index < otpInputs.length - 1) {
                    otpInputs[index + 1].focus();
                }
            });
            input.addEventListener('keydown', (e) => {
                if (e.key === 'Backspace' && !e.target.value && index > 0) {
                    otpInputs[index - 1].focus();
                }
            });
        });
    }

    showForm(formName) {
        // Hide all forms
        this.forms.forEach(form => form.classList.remove('active'));

        // Show selected form
        const selectedForm = document.getElementById(`${formName}-form`);
        if (selectedForm) {
            selectedForm.classList.add('active');
            // Scroll to top
            document.querySelector('.auth-card-wrapper').scrollTop = 0;
        }
    }

    handleLogin(event) {
        event.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;

        // Validation
        if (!this.validateEmail(email)) {
            this.showError('Invalid email address');
            return;
        }

        if (password.length < 6) {
            this.showError('Password must be at least 6 characters');
            return;
        }

        // Simulate login
        this.showSuccess('Login successful! Redirecting...');
        setTimeout(() => {
            window.location.href = '/projects/admin-dashboard/index.html';
        }, 1500);
    }

    handleSignup(event) {
        event.preventDefault();
        const firstname = document.getElementById('signup-fname').value;
        const lastname = document.getElementById('signup-lname').value;
        const email = document.getElementById('signup-email').value;
        const password = document.getElementById('signup-password').value;
        const confirm = document.getElementById('signup-confirm').value;
        const terms = event.target.querySelector('[name="terms"]').checked;

        // Validation
        if (!firstname.trim() || !lastname.trim()) {
            this.showError('Please enter your full name');
            return;
        }

        if (!this.validateEmail(email)) {
            this.showError('Invalid email address');
            return;
        }

        if (password.length < 8) {
            this.showError('Password must be at least 8 characters');
            return;
        }

        if (password !== confirm) {
            this.showError('Passwords do not match');
            return;
        }

        if (!terms) {
            this.showError('You must agree to the terms of service');
            return;
        }

        this.showSuccess('Account created successfully!');
        setTimeout(() => {
            this.showForm('login');
            event.target.reset();
        }, 1500);
    }

    handleForgotPassword(event) {
        event.preventDefault();
        const email = document.getElementById('forgot-email').value;

        if (!this.validateEmail(email)) {
            this.showError('Invalid email address');
            return;
        }

        this.showSuccess('Reset link sent to ' + email);
        setTimeout(() => {
            this.showForm('reset-password');
            event.target.reset();
        }, 1500);
    }

    handleResetPassword(event) {
        event.preventDefault();
        const password = document.getElementById('reset-password').value;
        const confirm = document.getElementById('reset-confirm').value;

        if (password.length < 8) {
            this.showError('Password must be at least 8 characters');
            return;
        }

        if (password !== confirm) {
            this.showError('Passwords do not match');
            return;
        }

        this.showSuccess('Password reset successfully!');
        setTimeout(() => {
            this.showForm('login');
            event.target.reset();
        }, 1500);
    }

    handleOTP(event) {
        event.preventDefault();
        const otpInputs = document.querySelectorAll('.otp-input');
        const otp = Array.from(otpInputs).map(input => input.value).join('');

        if (otp.length !== 6) {
            this.showError('Please enter all 6 digits');
            return;
        }

        if (!/^\d+$/.test(otp)) {
            this.showError('OTP must contain only numbers');
            return;
        }

        this.showSuccess('Identity verified successfully!');
        setTimeout(() => {
            window.location.href = '/projects/admin-dashboard/index.html';
        }, 1500);
    }

    togglePassword(inputId) {
        const input = document.getElementById(inputId);
        const type = input.type === 'password' ? 'text' : 'password';
        input.type = type;
    }

    updatePasswordStrength(password) {
        if (!this.strengthBar) return;

        let strength = 0;
        let text = '';
        let className = '';

        if (password.length >= 8) strength++;
        if (password.length >= 12) strength++;
        if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
        if (/\d/.test(password)) strength++;
        if (/[!@#$%^&*]/.test(password)) strength++;

        const percentage = (strength / 5) * 100;
        this.strengthBar.style.width = percentage + '%';

        if (strength <= 2) {
            text = 'Weak password';
            className = 'weak';
        } else if (strength <= 3) {
            text = 'Medium password';
            className = 'medium';
        } else {
            text = 'Strong password';
            className = 'strong';
        }

        this.strengthBar.className = `strength-bar ${className}`;
        this.strengthText.textContent = text;
    }

    validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    showSuccess(message) {
        this.successMessage.querySelector('.message-text').textContent = message;
        this.successMessage.classList.add('show');
        setTimeout(() => {
            this.successMessage.classList.remove('show');
        }, 4000);
    }

    showError(message) {
        this.errorMessage.querySelector('.message-text').textContent = message;
        this.errorMessage.classList.add('show');
        setTimeout(() => {
            this.errorMessage.classList.remove('show');
        }, 4000);
    }
}

// Initialize Auth App
let authApp;
document.addEventListener('DOMContentLoaded', () => {
    authApp = new AuthApp();
});

// Social login buttons
document.querySelectorAll('.social-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        const provider = this.classList.contains('google') ? 'Google' : 'GitHub';
        authApp.showSuccess(`Logging in with ${provider}...`);
        setTimeout(() => {
            window.location.href = '/projects/admin-dashboard/index.html';
        }, 1500);
    });
});
