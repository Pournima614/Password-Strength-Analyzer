function checkPassword() {

    let password = document.getElementById("password").value;

    let strength = "";

    let regexUpper = /[A-Z]/;
    let regexLower = /[a-z]/;
    let regexNumber = /[0-9]/;
    let regexSpecial = /[@$!%*?&]/;

    if(password.length < 6){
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
