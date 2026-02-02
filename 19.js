function countingWords(string){
  let space = 0 ;
  for (i = 0 ; i< string.length ; i++){
       if (string[i] == " "){
        space += 1 ;
    }
  }
  console.log("Number of words in the sentence is :" , space + 1);
         
}
countingWords("This is the first snetence")
countingWords("Can the answer still change if loop continues") ; 




// agar space jyaada hoga toh word count bhi jyaada so.

function countingWords(str) {
  let words = 0;
  let inWord = false;

  for (let i = 0; i < str.length; i++) {
    if (str[i] !== " " && !inWord) {
      words++;
      inWord = true;
    }
    else if (str[i] === " ") {
      inWord = false;
    }
  }

  console.log("Number of words in the sentence is:", words);
}

countingWords("     This   is   the   first   sentence");







// ❓ Can the answer still change if loop continues?

// Yes → don’t return

// No → return

// ❓ Do I want output once or many times?

// Once → print after loop

// Many → print inside loop