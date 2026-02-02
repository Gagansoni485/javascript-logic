// let num = 0 ;
// let fact = num ;
// if  (num < 0){
//     console.log("Enter a positive number") ;
// }
//     else if (num == 0){
//         console.log("Factorial of 0 is 1")
//     }
//     else{
//         for(i = num-1 ; i>0 ; i--){
//             fact = fact*(i) ;
//         }
//     console.log("Factorial of " + num + " is " + fact) ;
//     }



//     function factorial(num){
//     let fact = num ;
//     if  (num < 0){
//     console.log("Enter a positive number") ;
// }
//     else if (num == 0){
//         console.log("Factorial of 0 is 1")
//     }
//     else{
//         for(i = num-1 ; i>0 ; i--){
//             fact = fact*(i) ;
//         }
//     console.log("Factorial of " + num + " is " + fact) ;
//     }
//     }
//     factorial() ;


    // Easy method

    function calculateFactorial(n){
      //  if (n < 0  ||  typeof(n) !== "number" || typeof(n) !== "integer"){   // javascript me integer ka data type nahi hota hai , sab number hi hote hai
        if (n < 0  ||  typeof(n) !== "number" || !Number.isInteger(n)){
            console.log("check the input") ;
            return ;
        }
        result = 1 ;
        for (let i = 1 ; i<=n ; i++){ 
            result = result * i ;
        }
        return result ;
    }
    console.log(calculateFactorial("esdrtfvgbynhujmi")) ;