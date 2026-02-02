function passwordChecker(str){
        if (str.length < 8){
            console.log("password must have minimum 8 character")
        }
    for (let j= 0 ; j< str.length ; j++){
        if (str.charCodeAt(j) >= 65 && str.charCodeAt(j) <= 90 ){
            console.log("password is strong")
            return ;
        }
    } 
     console.log("password must have uupercase")
}
passwordChecker("qwerthgg")











function passwordChecker(str) {

    if (str.length < 8) {
        console.log("password must have minimum 8 character");
        return;
    }

    for (let j = 0; j < str.length; j++) {
        if (str.charCodeAt(j) >= 65 && str.charCodeAt(j) <= 90) {
            console.log("password is strong");
            return;
        }
    }

    console.log("password must contain uppercase letter");
}
passwordChecker("qwertyuiASF")




function passwordChecker(str) {

    // length check (outside loop)
    if (str.length < 8) {
        console.log("password must have minimum 8 character");
        return;
    }

    let hasUpper = false;
    let hasNumber = false;
    let hasSpecial = false;

    for (let j = 0; j < str.length; j++) {

        let code = str.charCodeAt(j);

        if (code >= 65 && code <= 90) {
            hasUpper = true;
        }
        else if (code >= 48 && code <= 57) {
            hasNumber = true;
        }
        else if (!(code >= 97 && code <= 122)) {
            hasSpecial = true;
        }
    }

    if (hasUpper && hasNumber && hasSpecial) {
        console.log("password is strong");
    }
    else {
        console.log("password is weak");
    }
}

passwordChecker("qwerT12@");
