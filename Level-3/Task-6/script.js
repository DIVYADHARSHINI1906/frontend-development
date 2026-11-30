// ==========================================================
// Level 3 - Task 6: Form Styling and Validation JavaScript
// Cognifyz Front-End Development Internship Program
// ==========================================================

document.addEventListener("DOMContentLoaded", () => {
    // Form and input elements
    const form = document.getElementById("registration-form");
    const fullnameInput = document.getElementById("fullname");
    const emailInput = document.getElementById("email");
    const phoneInput = document.getElementById("phone");
    const domainSelect = document.getElementById("domain");
    const passwordInput = document.getElementById("password");
    const confirmPasswordInput = document.getElementById("confirm-password");
    const termsCheckbox = document.getElementById("terms");
    const togglePwdBtn = document.getElementById("toggle-pwd");
    const pwdMeter = document.getElementById("pwd-meter");
    const pwdStrengthText = document.getElementById("pwd-strength-text");
    const formAlert = document.getElementById("form-alert");
    const btnReset = document.getElementById("btn-reset");

    // Modal elements
    const successModal = document.getElementById("success-modal");
    const modalSummary = document.getElementById("modal-summary");
    const btnCloseModal = document.getElementById("btn-close-modal");

    // Regular Expression Patterns
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const phoneRegex = /^[0-9]{10}$/;
    const nameRegex = /^[a-zA-Z\s]{3,40}$/;

    /**
     * Sets error UI state for a field
     */
    function setError(input, message) {
        const formGroup = input.closest(".form-group");
        formGroup.classList.remove("success");
        formGroup.classList.add("error");
        const errorSmall = formGroup.querySelector(".error-msg");
        if (errorSmall) {
            errorSmall.textContent = message;
        }
    }

    /**
     * Sets success UI state for a field
     */
    function setSuccess(input) {
        const formGroup = input.closest(".form-group");
        formGroup.classList.remove("error");
        formGroup.classList.add("success");
        const errorSmall = formGroup.querySelector(".error-msg");
        if (errorSmall) {
            errorSmall.textContent = "";
        }
    }

    /**
     * Clears validation UI state for a field
     */
    function clearStatus(input) {
        const formGroup = input.closest(".form-group");
        formGroup.classList.remove("error", "success");
        const errorSmall = formGroup.querySelector(".error-msg");
        if (errorSmall) {
            errorSmall.textContent = "";
        }
    }

    // --- Validation Rules for each field ---

    function validateFullName() {
        const val = fullnameInput.value.trim();
        if (!val) {
            setError(fullnameInput, "Full Name is required.");
            return false;
        }
        if (val.length < 3) {
            setError(fullnameInput, "Name must be at least 3 characters.");
            return false;
        }
        if (!nameRegex.test(val)) {
            setError(fullnameInput, "Name can only contain alphabets and spaces.");
            return false;
        }
        setSuccess(fullnameInput);
        return true;
    }

    function validateEmail() {
        const val = emailInput.value.trim();
        if (!val) {
            setError(emailInput, "Email address is required.");
            return false;
        }
        if (!emailRegex.test(val)) {
            setError(emailInput, "Please enter a valid email address (e.g. name@domain.com).");
            return false;
        }
        setSuccess(emailInput);
        return true;
    }

    function validatePhone() {
        const val = phoneInput.value.trim().replace(/\D/g, ""); // clean non-digits
        if (!val) {
            setError(phoneInput, "Phone number is required.");
            return false;
        }
        if (!phoneRegex.test(val)) {
            setError(phoneInput, "Please enter a valid 10-digit mobile number.");
            return false;
        }
        setSuccess(phoneInput);
        return true;
    }

    function validateDomain() {
        const val = domainSelect.value;
        if (!val) {
            setError(domainSelect, "Please choose an internship domain.");
            return false;
        }
        setSuccess(domainSelect);
        return true;
    }

    function checkPasswordStrength(password) {
        let score = 0;
        if (password.length >= 8) score++;
        if (/[A-Z]/.test(password)) score++;
        if (/[0-9]/.test(password)) score++;
        if (/[^A-Za-z0-9]/.test(password)) score++;

        if (password.length === 0) {
            pwdMeter.style.width = "0%";
            pwdMeter.style.backgroundColor = "transparent";
            pwdStrengthText.textContent = "Password strength";
            return 0;
        } else if (score <= 1) {
            pwdMeter.style.width = "30%";
            pwdMeter.style.backgroundColor = "#ef4444";
            pwdStrengthText.textContent = "Weak (Add numbers & special characters)";
            return 1;
        } else if (score <= 3) {
            pwdMeter.style.width = "65%";
            pwdMeter.style.backgroundColor = "#f59e0b";
            pwdStrengthText.textContent = "Medium strength";
            return 2;
        } else {
            pwdMeter.style.width = "100%";
            pwdMeter.style.backgroundColor = "#10b981";
            pwdStrengthText.textContent = "Strong password";
            return 3;
        }
    }

    function validatePassword() {
        const val = passwordInput.value;
        checkPasswordStrength(val);

        if (!val) {
            setError(passwordInput, "Password is required.");
            return false;
        }
        if (val.length < 8) {
            setError(passwordInput, "Password must be at least 8 characters long.");
            return false;
        }
        if (!/[0-9]/.test(val)) {
            setError(passwordInput, "Password must contain at least 1 digit (0-9).");
            return false;
        }
        setSuccess(passwordInput);

        // Also recheck confirm password if it already has text
        if (confirmPasswordInput.value.length > 0) {
            validateConfirmPassword();
        }
        return true;
    }

    function validateConfirmPassword() {
        const val = confirmPasswordInput.value;
        const origVal = passwordInput.value;

        if (!val) {
            setError(confirmPasswordInput, "Please confirm your password.");
            return false;
        }
        if (val !== origVal) {
            setError(confirmPasswordInput, "Passwords do not match.");
            return false;
        }
        setSuccess(confirmPasswordInput);
        return true;
    }

    function validateTerms() {
        if (!termsCheckbox.checked) {
            setError(termsCheckbox, "You must accept the internship terms to proceed.");
            return false;
        }
        setSuccess(termsCheckbox);
        return true;
    }

    // --- Real-time Event Listeners ---
    fullnameInput.addEventListener("blur", validateFullName);
    fullnameInput.addEventListener("input", () => {
        if (fullnameInput.closest(".form-group").classList.contains("error")) {
            validateFullName();
        }
    });

    emailInput.addEventListener("blur", validateEmail);
    emailInput.addEventListener("input", () => {
        if (emailInput.closest(".form-group").classList.contains("error")) {
            validateEmail();
        }
    });

    phoneInput.addEventListener("blur", validatePhone);
    phoneInput.addEventListener("input", () => {
        if (phoneInput.closest(".form-group").classList.contains("error")) {
            validatePhone();
        }
    });

    domainSelect.addEventListener("change", validateDomain);

    passwordInput.addEventListener("input", () => {
        checkPasswordStrength(passwordInput.value);
        if (passwordInput.closest(".form-group").classList.contains("error")) {
            validatePassword();
        }
    });
    passwordInput.addEventListener("blur", validatePassword);

    confirmPasswordInput.addEventListener("input", () => {
        if (confirmPasswordInput.closest(".form-group").classList.contains("error")) {
            validateConfirmPassword();
        }
    });
    confirmPasswordInput.addEventListener("blur", validateConfirmPassword);

    termsCheckbox.addEventListener("change", validateTerms);

    // Toggle Password Visibility
    togglePwdBtn.addEventListener("click", () => {
        const type = passwordInput.getAttribute("type") === "password" ? "text" : "password";
        passwordInput.setAttribute("type", type);
        confirmPasswordInput.setAttribute("type", type);
        togglePwdBtn.textContent = type === "password" ? "👁️" : "🙈";
    });

    // Form Submit Handler
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        // Run all field validations
        const isNameValid = validateFullName();
        const isEmailValid = validateEmail();
        const isPhoneValid = validatePhone();
        const isDomainValid = validateDomain();
        const isPwdValid = validatePassword();
        const isConfirmValid = validateConfirmPassword();
        const isTermsValid = validateTerms();

        const isFormValid = isNameValid && isEmailValid && isPhoneValid && isDomainValid && isPwdValid && isConfirmValid && isTermsValid;

        if (!isFormValid) {
            formAlert.className = "alert-box alert-error";
            formAlert.textContent = "Please resolve the highlighted errors in the form before submitting.";
            formAlert.style.display = "block";
            return;
        }

        // Success State
        formAlert.style.display = "none";

        // Populate Modal Summary
        modalSummary.innerHTML = `
            <strong>Candidate:</strong> ${fullnameInput.value.trim()}<br>
            <strong>Email:</strong> ${emailInput.value.trim()}<br>
            <strong>Phone:</strong> ${phoneInput.value.trim()}<br>
            <strong>Track:</strong> ${domainSelect.value}<br>
            <strong>Integrity Agreement:</strong> Accepted & Verified
        `;

        successModal.style.display = "flex";
    });

    // Close Modal
    btnCloseModal.addEventListener("click", () => {
        successModal.style.display = "none";
        form.reset();
        document.querySelectorAll(".form-group").forEach(clearStatus);
        pwdMeter.style.width = "0%";
        pwdStrengthText.textContent = "Password strength";
    });

    // Reset Form
    btnReset.addEventListener("click", () => {
        form.reset();
        document.querySelectorAll(".form-group").forEach(clearStatus);
        pwdMeter.style.width = "0%";
        pwdStrengthText.textContent = "Password strength";
        formAlert.style.display = "none";
    });
});
