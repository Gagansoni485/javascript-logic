// method 1

let naam = "Software developer" ;
console.log(naam.length) ; // length of string
console.log(naam[0]) ; // indexing
console.log(...naam) ; // spread operator

var length = naam.length ;
for (let i  =length-1 ; i >=0 ; i--){
    console.log(naam[i]); 
};



// method 2

function reverseString(str){
    let result = "";
    if (typeof(str) !== "string"){
       //  return ("input must be string");   
       throw new Error("input must be string"); // throw new Error is used to generate custom error messages
    }
    for (i=str.length -1 ; i>=0 ; i--){
        //result = result +str[i];  // result pehle blank tha  , loop chla , string ka pehla element add hua , fir dusra and so on
          result += str[i] ;   
    }
    return result ; 
}
console.log(reverseString("hello world")) ;
console.log(reverseString("software development")) ;
console.log(reverseString(1234576)) ;  // nothing happened
console.log("program") ;

