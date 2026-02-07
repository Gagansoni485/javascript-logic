function bigWord(str){
    if (str.length === 0){
        console.log("There must be some string")
        return ;
    }
   let words = str.split(" ")
   let big = words[0];
   for (let i =0 ; i<words.length ; i++){
    if(words[i].length > big.length){
        big = words[i];
    }
   }
   console.log(big)
}
bigWord("I am Gagan soni")

// string ki lambai .length se nikali ja sakti hai , chahe wo array ka element hi kyu na ho


// doosra method

function biggest(str){
    if (str.trim().length === 0){
        console.log("There must be some string")
}
let words = str.split(" ") ; 
words.sort((a,b) => a.length -b.length )  // sort the array in increasing order of length
console.log(words) ;
return words.at(-1) ;
}
console.log(biggest("I am issjevoi isb djb  maowoffheffh Gagasoni")) ;