// let string = "GAGAN" ; 
// let str = "" ;
// for (i = 0 ; i<string.length ; i++){
//      str = string[i]    // Logic yaha galat hai  , string ka sirf last wala element hi aayega hai i.e "N"
// }

// let vtr = "" ;
// for(i = str.length ; i>= 0 ; i--){
//         vtr = string[i] ;  // same string ka pehle element hi aayega yaha i.e "G"
// }

// if (str === vtr){     //  "N" != "G"  (coincidence)
//     console.log("palindrome") ;
// }
// else {
//     console.log("not palindrome") ;
// }

// to compare whole of the string we need add the element of string in empty "str" & "vtr"


let string = "MISSISSIPPI" ; 
let str = "" ;
for (i = 0 ; i<string.length ; i++){
     str = str +string[i]    // ab sahi
}

let vtr = "" ;
for(i = str.length ; i>= 0 ; i--){
        vtr = vtr + string[i] ;  // yaha bhi
}

if (str === vtr){     
    console.log("palindrome") ;
}
else {
    console.log("not palindrome") ;
}