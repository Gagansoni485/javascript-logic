// number to string 

function Armstrong(n){
    let str = n.toString() ; 
    let result = 0 ;
    for ( let i= 0  ; i <str.length ; i++){
        result = result + str[i]**str.length ;
    }
    if (str ==+ result){
        console.log(n , "is an armstrong number") ;
    }
    else{
        console.log("Not an Armstrong number") ; 
    }
}
Armstrong(370) ;
Armstrong(92727)



// number to array

   function isArmstrong(inputNumber) {
    // Validate if the number is a positive integer or not
    console.log(inputNumber);

    let number = inputNumber;
    const digits = [];

    while(number > 0) {
        let lastDigit = number % 10;
        number = Math.floor(number / 10);
        digits.push(lastDigit);
    }

    const length = digits.length;
    //console.log("Length is", length);
    let sum = 0;
    digits.forEach(d => {
        //console.log(d,length, Math.pow(d, length));
        sum += Math.pow(d, length);
    })

    return sum === inputNumber;
    // if(sum === inputNumber) {
    //     return true;
    // }

    // return false;
}

console.log("isArmstrong(153)", isArmstrong(153));
console.log("isArmstrong(370)", isArmstrong(370));