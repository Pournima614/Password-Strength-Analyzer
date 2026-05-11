function checkPassword() {

    let password = document.getElementById("password").value;

    let strength = "";

    let regexUpper = /[A-Z]/;
    let regexLower = /[a-z]/;
    let regexNumber = /[0-9]/;
    let regexSpecial = /[@$!%*?&]/;

    if(password.length < 6){# Password Strength Analyzer

This project checks the strength of a password.

## Features
- Check password length
- Detect uppercase and lowercase letters
- Detect numbers and special characters
- Show Weak, Medium, or Strong password

## Technologies Used
- HTML
- CSS
- JavaScript
        strength = "Weak Password";
    }
    else if(
        regexUpper.test(password) &&
        regexLower.test(password) &&
        regexNumber.test(password) &&
        regexSpecial.test(password)
    ){
        strength = "Strong Password";
    }
    else{
        strength = "Medium Password";
    }

    document.getElementById("result").innerHTML = strength;
}