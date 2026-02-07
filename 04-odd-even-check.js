function isOddeven(number){
    if (number%2 == 0){
        console.log( number, "number is even" )
    }
    else{
        console.log("number is odd" , number)
    }
}
isOddeven(0) ; 

// 2nd method 

function isOddeven2(num){
    return num%2 ==0?"even":"odd"
}
console.log(isOddeven2(45)) ;