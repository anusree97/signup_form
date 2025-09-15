document.addEventListener('DOMContentLoaded', function () {
    const form = document.querySelector('.needs-validation');
    form.addEventListener('submit', function (event) {
        let isValid = true;
        const namePattern = /^[A-Za-z\s]{2,}$/;
        if (!namePattern.test(fullName.value.trim())) {
            fullName.setCustomValidity('Please enter a valid name.');
            isValid = false;
        } else {
            fullName.setCustomValidity('');
        }
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email.value.trim())) {
            email.setCustomValidity('Please enter a valid email address.');
            isValid = false;
        } else {
            email.setCustomValidity('');
        }

        const passwordPattern =
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
        if (!passwordPattern.test(password.value)) {
            password.setCustomValidity(
                'Password must have 8+ chars, uppercase, lowercase, number, and special character.'
            );
            isValid = false;
        } else {
            password.setCustomValidity('');
        }

        // 🔹 Confirm Password
        if (password.value !== confirmPassword.value) {
            confirmPassword.setCustomValidity('Passwords do not match');
            isValid = false;
        } else {
            confirmPassword.setCustomValidity('');
        }

        // 🔹 Prevent submission if invalid
        if (!isValid || !form.checkValidity()) {
            event.preventDefault();
            event.stopPropagation();
        }

        form.classList.add('was-validated');
    },
        false
    );
});
    







