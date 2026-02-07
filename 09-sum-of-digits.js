// function sum(number){
//     let total = 0; 
//      for ( i= 0 ; i <number.length ; i++){     // NUMBERS DON'T HAVE LENGTH PROPERTY ONLY STRINGS AND ARRAYS HAVE LENGTH PROPERTY
//         total = total + i ;
//         return total ;
//      }
// }
// sum(12345) ;



function sum(number){
    let Num = [...number.toString()]; // converting number to string and then using spread operator to convert string to array of characters
    let total = 0 ;
    for (i=0 ; i<Num.length ; i++){
        total = total + Number(Num[i]); //   Number() converting string in array back to number
    }
    console.log(total);
}
sum(-12345) ;

