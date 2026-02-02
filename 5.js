// 1st method

let arr = [-1,-2,-98765,-3,-4,-5];
console.log("Method 1 :" , Math.min(...arr)) ;    // spread operator ...arr  jo array ko individual elements me tod deta hai



 // 2nd method
let num1 = 1 ;
let num2 = 3 ;
let num3 = 2 ;

 if (num1 < num2 && num1 < num3 ){
    console.log("num1 is smallest" , num1) ;
 }
 else if (num2 < num1 && num2 < num3){
    console.log("num2 is smallest" , num2) ;
 }
 else if (num1 == num2 && num2 == num3){
    console.log("all numbers are equal" , num1) 
}
 else{
    console.log("num3 is smallest" , num3) ;
 }


 // 3nd method
 let brr = [45,67,12,89,23,5,78] ;
 brr.sort( (a,b) => a-b ) ;    // ascending order me sort karne ke liye 
 console.log("Method 3 :" , brr[0]) ;


 function checkNumber(num1 , num2 , num3){
   if(typeof num1 === 'string' || typeof num2 === 'string' || typeof num3 === 'string') console.log("Invalid input , strings are not allowed");
 }
 checkNumber(1, 'a', 3);
 

 // 4th method

 var a = 20;
 var b = 30;
 var c = 10;

 let smallest = a ;
 if(b<smallest){
    smallest = b;
 }
 if(c<smallest){
    smallest = c;
 }
 console.log("Method 4 :" , smallest);