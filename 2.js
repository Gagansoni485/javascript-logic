var a =30 
var b= 20
sum = a+b ; 
console.log("sum of the value is :" , sum) ; 

// taking input from the user 

let x = Number(prompt("Enter first number"));
let y = Number(prompt("Enter second number"));

let sum = x + y;
console.log("Sum:", sum);




// finction ke saath 
function add (a,b){
    console.log("sum of two number is :" , a+b) ;
}
add(56,789) ;
add(-1,3);
add(2.4 , 5);
add(0.1 ,5.6) ;   // some value cannot be added properly due to floating point precision , means 0.1+0.2 = 0.30000000000004
 // some numbers cannot be represented exactly in binary system