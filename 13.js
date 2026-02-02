
let of , power ;
function exponent (of , power){
    let exp = 1 ;                    // variables should stay inside the function.
    for(let i=0 ; i < power ; i++){
        exp = exp * of ; 
    }
    return exp ;          // If a function calculates something, it must return it,
}
console.log (exponent (8,7)) ; 


// 2nd method

function exponent2 (of , power){
    console.log(of**power)
}
exponent2 (5,3) ;