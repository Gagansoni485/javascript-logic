function anagrams(string1 , string2){
    if(string1.length !== string2.length){
        console.log("Not comparable");
        return ;
    }

    let freq1 = {} ;
    for (let i = 0 ; i<string1.length ; i++){
          let ch1 = string1[i] ;
     if(freq1[ch1]){
        freq1[ch1]++ ;
    }
    else{
        freq1[ch1] =1 ;
    }
    }
  
    let freq2 = {} ;
    for(let j =0 ; j<string2.length ; j++){
        let ch2 = string2[j]
     if(freq2[ch2]){
        freq2[ch2]++ ;
    }
    else{
        freq2[ch2] =1 ;
    }
    }
    
    for (let key in freq1){
        if (freq1[key] !== freq2[key]){
          console.log("not anagram")
        }
    }
       console.log("anagram")
}
anagrams("cat", "act")






function anagrams(string1, string2) {

    if (string1.length !== string2.length) {
        return false;
    }

    let arr2 = string2.split(""); // to mark used chars

    for (let i = 0; i < string1.length; i++) {
        let found = false;

        for (let j = 0; j < arr2.length; j++) {
            if (string1[i] === arr2[j]) {
                found = true;
                arr2[j] = null; // mark as used
                break;
            }
        }

        if (!found) {
            return false;
        }
    }

    return true;
}

console.log(anagrams("cat", "act")); // true
console.log(anagrams("cat", "car")); // false

