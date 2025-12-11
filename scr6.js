function validateForm() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();

    let valid = true;

    // Name Validation
    if (name === "") {
        document.getElementById("nameError").innerText = "Name is required.";
        valid = false;
    } else {
        document.getElementById("nameError").innerText = "";
    }

    // Email Validation
    if (!email.includes("@") || !email.includes(".")) {
        document.getElementById("emailError").innerText = "Enter a valid email.";
        valid = false;
    } else {
        document.getElementById("emailError").innerText = "";
    }

    // Password Validation
    if (password.length < 6) {
        document.getElementById("passwordError").innerText = "Password must be at least 6 characters.";
        valid = false;
    } else {
        document.getElementById("passwordError").innerText = "";
    }

    return valid; // if false → form won't submit
}
