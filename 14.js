// function vowelConsonants (str) {
//     let count = 0 ; 
//     for (i = 0 ; i<str.length ; i++){
//         if (str[i] === "a" || "e" ||  "i" ||  "o" || "u" || "A" ||  "E" ||  "I" ||  "O" ||  "U"){     // ye logic galat hai
//             count = count + 1 ;                              // kyuki if condition me har baar str[i] ko compare nahi kar raha hai
//         }
//     }
//      console.log("number of vowels in the string is :" , count) ;
// }
// vowelConsonants ("GAGAN") ;






function vowelConsonants (str) {
    let count = 0 ; 
    let num = 0 ;
    let space = 0 ;
    for (i = 0 ; i<str.length ; i++){
        if (str[i] === "a" || str[i] === "e" || str[i] === "i" || str[i] === "o" || str[i] === "u" || str[i] === "A" || str[i] === "E" || str[i] === "I" || str[i] === "O" || str[i] === "U"){
            count += 1 ;
        }
       // else if (str[i] >= '0' && str[i] <= '9' && str[i] === " "  ){   // ye logic galat hai , kyuki ek character ek saath number & space nahi ho sakta
             else if (str[i] >= '0' && str[i] <= '9'  ){

            num += 1 ;
        }
        else if (str[i] === " "){
            space += 1 ;
        }
     console.log("number of vowels in the string is :" , count ) ;
     console.log("Number of consonants : ",  str.length - (num + count + space))  ; 
}
}



vowelConsonants ("sakshigopal") ;
vowelConsonants ("GAGAN123 ") ;
vowelConsonants ("Hello World 456") ;