function upperLower(letter){
    if (letter.charCodeAt(0)>=97 && letter.charCodeAt(0) <=122 ){
        console.log(letter , "is a smaller case letter")
    }
    else if(letter.charCodeAt(0)>=65 && letter.charCodeAt(0) <=90){
          console.log(letter , "is a upper case letter")
    }
}
upperLower("S")