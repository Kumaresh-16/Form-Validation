document.getElementById("form-Validate").addEventListener("submit", function (event) {

    event.preventDefault();

    let userName = document.getElementById("userName").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let confirmPassword = document.getElementById("confirmPassword").value.trim();

    let uNameError = document.getElementById("uName-error");
    let emailError =  document.getElementById("mail-error");
    let passwordError =  document.getElementById("password-error");
    let cPasswordError =  document.getElementById("cPassword-error");

    let uNamePattern = /^[A-Za-z]+ [A-za-z]+$/;
    let emailPattern = /^[a-z0-9]+@[a-z]{4,}\.[a-z]{2,}$/;
    let passwordPattern = /^[A-Za-z]+ [A-za-z]+$/;
    let confirmPasswordPattern = /^[A-Za-z]+ [A-za-z]+$/;

    // let isValid = true;

    if (userName === "") {
        uNameError.innerText = "*Name is required";
        isValid = false;
    }
    else if (!uNamePattern.test(userName)) {
        uNameError.innerText = "*Enter Your Full Name"
        isValid = false;
    }
    else if (uNamePattern.test(userName)) {
        uNameError.innerText = ""
        isValid = true;
    }

    if (email === "") {
        emailError.innerText = "*Email is required";
        isValid = false;
    }
    else if (!emailPattern.test(email)) {
        emailError.innerText = "*Enter a Valid Email"
        isValid = false;
    }
    else if (emailPattern.test(email)) {
        emailError.innerText = ""
        isValid = true;
    }

    if (password === "") {
        passwordError.innerText = "*Password is required";
        isValid = false;
    }
    else if (password.length < 3 || password.length >10) {
        passwordError.innerText = "*Enter a Password Charater between 3 to 10";
        isValid = false;
    }
    else if (password.length > 3 || password.length < 10) {
        passwordError.innerText = "";
        isValid = true;
    }

    if (confirmPassword === "") {
        cPasswordError.innerText = "*Comfirm Password is required";
        isValid = false;
    }
    else if (confirmPassword !== password) {
        cPasswordError.innerText = "*Password Not Match";
        isValid = false;
    }
    else if (confirmPassword === password) {
        cPasswordError.innerText = "";
        isValid = true;
    }

    if ( isValid ) {

        alert(`Hi ${userName}, Welcome to Our Website`);
        console.log(`User Name : ${userName} , Email : ${email} , Password : ${password} , Confirm Password : ${confirmPassword}`);
        
    }
});

