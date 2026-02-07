function generatehash(str){
    let arr = str.split(" ");;
    arr.unshift("#");
    let  fullword = " ";
    for (let i =0 ; i<arr.length ; i++){
      //  fullword.push(arr[i]) ;   // works only for arrays
      fullword += arr[i] ;
    }
    console.log(fullword) ;

}
generatehash("I am gagan soni") ;




function generatehash(str) {

    let arr = str.split(" ");
    let fullword = "#";

    for (let i = 0; i < arr.length; i++) {

        let word = arr[i];

        // capitalize each word
        let capWord = word[0].toUpperCase() + word.slice(1);

        fullword = fullword + capWord;
    }

    console.log(fullword);
}

generatehash("i am gagan soni");


// for concatenation ;

let str = "hello this is javascript logic"
word = str.split(" ");
console.log(word) ;
// words= word.join();  // comma me aayega
 words = word.join("");  // no comma
console.log(words) ;
