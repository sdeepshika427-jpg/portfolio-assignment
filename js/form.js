/*
==========================================================
Contact Form Validation
----------------------------------------------------------
Features:
1. Name validation (required)
2. Email validation using regex
3. Phone validation (10 digits)
4. Message validation (required)
5. Error messages below inputs
6. Success message
7. Prevent form submission if invalid
8. Real-time validation
==========================================================
*/

document.addEventListener("DOMContentLoaded", () => {

    // ======================================================
    // Select Form Elements
    // ======================================================

    const form = document.getElementById("contactForm");

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const phoneInput = document.getElementById("phone");
    const messageInput = document.getElementById("message");

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const phoneError = document.getElementById("phoneError");
    const messageError = document.getElementById("messageError");

    const successMessage = document.getElementById("successMessage");

    if (!form) return;

    // ======================================================
    // Regex Patterns
    // ======================================================

    const emailRegex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const phoneRegex =
        /^[0-9]{10}$/;

    // ======================================================
    // Helper Functions
    // ======================================================

    function showError(input, errorElement, message) {

        errorElement.textContent = message;

        input.style.borderColor = "#dc2626";

    }

    function clearError(input, errorElement) {

        errorElement.textContent = "";

        input.style.borderColor = "#e5e7eb";

    }

    function clearSuccess() {

        successMessage.textContent = "";

    }

    // ======================================================
    // Validation Functions
    // ======================================================

    function validateName() {

        const value = nameInput.value.trim();

        if (value === "") {

            showError(
                nameInput,
                nameError,
                "Name is required."
            );

            return false;

        }

        clearError(nameInput, nameError);

        return true;
    }

    function validateEmail() {

        const value = emailInput.value.trim();

        if (value === "") {

            showError(
                emailInput,
                emailError,
                "Email is required."
            );

            return false;
        }

        if (!emailRegex.test(value)) {

            showError(
                emailInput,
                emailError,
                "Please enter a valid email address."
            );

            return false;
        }

        clearError(emailInput, emailError);

        return true;
    }

    function validatePhone() {

        const value = phoneInput.value.trim();

        if (value === "") {

            showError(
                phoneInput,
                phoneError,
                "Phone number is required."
            );

            return false;
        }

        if (!phoneRegex.test(value)) {

            showError(
                phoneInput,
                phoneError,
                "Phone number must contain exactly 10 digits."
            );

            return false;
        }

        clearError(phoneInput, phoneError);

        return true;
    }

    function validateMessage() {

        const value = messageInput.value.trim();

        if (value === "") {

            showError(
                messageInput,
                messageError,
                "Message is required."
            );

            return false;
        }

        clearError(messageInput, messageError);

        return true;
    }

    // ======================================================
    // Real-Time Validation
    // ======================================================

    nameInput.addEventListener("input", () => {

        validateName();
        clearSuccess();

    });

    emailInput.addEventListener("input", () => {

        validateEmail();
        clearSuccess();

    });

    phoneInput.addEventListener("input", () => {

        // Allow only numeric input
        phoneInput.value = phoneInput.value.replace(/\D/g, "");

        validatePhone();
        clearSuccess();

    });

    messageInput.addEventListener("input", () => {

        validateMessage();
        clearSuccess();

    });

    // ======================================================
    // Form Submission
    // ======================================================

    form.addEventListener("submit", (event) => {

        event.preventDefault();

        clearSuccess();

        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isPhoneValid = validatePhone();
        const isMessageValid = validateMessage();

        if (
            isNameValid &&
            isEmailValid &&
            isPhoneValid &&
            isMessageValid
        ) {

            successMessage.textContent =
                "Your message has been sent successfully!";

            successMessage.style.color = "#16a34a";

            form.reset();

            [
                nameInput,
                emailInput,
                phoneInput,
                messageInput
            ].forEach(input => {

                input.style.borderColor = "#e5e7eb";

            });

        }

    });

});