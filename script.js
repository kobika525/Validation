const form = document.getElementById("registerForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get input values
    let firstName = document.getElementById("firstName").value.trim();
    let lastName = document.getElementById("lastName").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let confirmPassword = document.getElementById("confirmPassword").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let nic = document.getElementById("nic").value.trim();

    // Error elements
    let firstNameError = document.getElementById("firstNameError");
    let lastNameError = document.getElementById("lastNameError");
    let emailError = document.getElementById("emailError");
    let passwordError = document.getElementById("passwordError");
    let confirmPasswordError = document.getElementById("confirmPasswordError");
    let phoneError = document.getElementById("phoneError");
    let nicError = document.getElementById("nicError");

    // Clear old errors
    firstNameError.textContent = "";
    lastNameError.textContent = "";
    emailError.textContent = "";
    passwordError.textContent = "";
    confirmPasswordError.textContent = "";
    phoneError.textContent = "";
    nicError.textContent = "";

    let isValid = true;

    // First Name validation
    if (firstName === "") {
        firstNameError.textContent = "First name is required";
        isValid = false;
    }

    // Last Name validation
    if (lastName === "") {
        lastNameError.textContent = "Last name is required";
        isValid = false;
    }

    // Email validation
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (email === "") {
        emailError.textContent = "Email is required";
        isValid = false;
    } else if (!email.match(emailPattern)) {
        emailError.textContent = "Enter valid email";
        isValid = false;
    }

    // Password validation
    if (password === "") {
        passwordError.textContent = "Password is required";
        isValid = false;
    } else if (password.length < 6) {
        passwordError.textContent = "Password must be at least 6 characters";
        isValid = false;
    }

    // Confirm Password validation
    if (confirmPassword === "") {
        confirmPasswordError.textContent = "Confirm your password";
        isValid = false;
    } else if (password !== confirmPassword) {
        confirmPasswordError.textContent = "Passwords do not match";
        isValid = false;
    }

    // Phone validation
    let phonePattern = /^[0-9]{10}$/;

    if (phone === "") {
        phoneError.textContent = "Phone number is required";
        isValid = false;
    } else if (!phone.match(phonePattern)) {
        phoneError.textContent = "Enter valid 10 digit phone number";
        isValid = false;
    }

    // NIC validation
    let nicPattern = /^([0-9]{9}[vVxX]|[0-9]{12})$/;

    if (nic === "") {
        nicError.textContent = "NIC number is required";
        isValid = false;
    } else if (!nic.match(nicPattern)) {
        nicError.textContent = "Enter valid NIC number";
        isValid = false;
    }

    // Success
    if (isValid) {
        alert("Form submitted successfully!");
        form.reset();
    }

});