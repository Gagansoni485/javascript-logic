// function wordOccurence(str , toFind){
//     let result = [] ;
//     let arr =[] ;
//     arr.push(toFind[i]) ;
//     let brr =[] ;
//     for (let i =0 ; i<str.length ; i++){
//         if(str[i] === toFind[0]){
//             for (let j = i ; j < toFind.length; j++){
//                     brr.push(str[j]) ;
//             }
//             if (arr[i] === brr[i]){
//                 result.push(i)
//             }
//         }
//     }
// }
// wordOccurence("is that" , "is")



// Strings are compared character-by-character, not index-by-index across arrays


function wordOccurence(str, toFind) {
    let result = [];
    let arr = [];
    let brr = [];

    // store characters of toFind
    for (let k = 0; k < toFind.length; k++) {
        arr.push(toFind[k]);   // pushing the string which  is toFind
    }

    for (let i = 0; i <= str.length - toFind.length; i++) {

        if (str[i] === toFind[0]) {

            brr = []; // reset for every attempt

            for (let j = 0; j < toFind.length; j++) {
                brr.push(str[i + j]);
            }

            // compare arrays
            let match = true;
            for (let x = 0; x < arr.length; x++) {
                if (arr[x] !== brr[x]) {
                    match = false;
                    break;
                }
            }

            if (match) {
                result.push(i);
            }
        }
    }

    console.log(result);
}

wordOccurence("is with gagan is that is", "is");




function wordOccurence1 (bigString , toFind){
    let result = [] ;
    let index = bigString.indexOf(toFind)
    while (index !== -1){
        result.push(index)
        index = bigString.indexOf(toFind , index+1)
    }
     console.log(result)
}
wordOccurence1("is with that is not is gagan is that is", "is" )