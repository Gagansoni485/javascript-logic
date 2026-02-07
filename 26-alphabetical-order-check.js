// function orderCheck(input){
//     let string = "abcdefghijklmnopqrstuvwxyz" ;
//     for ( let i = 0  ; i <string.length ; i++){
//         //  console.log(string[i] + ":" + i)
//          if ( input[i] < string[i]){   // wrong comparison 
//             console.log(true)
//          }
//          else{
//             console.log(false)
//          }
//     }
// }
// orderCheck("gagan")



function orderCheck(input){
    let alpha = "abcdefghijklmnopqrstuvwxyz";

    for (let i = 0; i < input.length - 1; i++) {
        let currentIndex = alpha.indexOf(input[i]);
        let nextIndex = alpha.indexOf(input[i + 1]);

        if (currentIndex > nextIndex) {
            return false;
        }
    }
    return true;
}

console.log(orderCheck("abc"));   // true
console.log(orderCheck("aeg"));   // true
console.log(orderCheck("gagan")); // false




function orderCheck(input){
    for ( let i = 0  ; i <input.length-1 ; i++){
        //  console.log(string[i] + ":" + i)
         if ( input[i] > input[i+1]){   // wrong comparison 
            return false
         }
        
    }
    return true ;
}
orderCheck("gagan")

 