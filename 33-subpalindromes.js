// function subPalindraom(str){
//     let result = [];
//     let arr =[] ;
//     let brr =[] ;

//     for (let i =0 ; i<str.length ; i++){
//         for (j =i+1 ; j<str.length ; j++){
//             if (str[i]=== str[j]){
//                 for (let k= i ; k>i && k<j ; k++){   // k>i(false immediately)
//                     arr.push(k)       // arr me 1 aajayega uska kya karenge ?
//                 }
//                 for (let l= j ; l<j && l>i ; k++){
//                     brr.push(l)
//                 }
//             }
//             else if (arr === brr){    // [] === []   always false  arrays are compared by reference not by content
//                 result.push(arr)
//             }
//             console.log(result)
//         }
//     }
// }
//subPalindraom("brasa")




function subPalindrome(str) {
    let result = [];

    for (let center = 0; center < str.length; center++) {

        // Odd length palindromes
        let left = center;
        let right = center;

        while (left >= 0 && right < str.length && str[left] === str[right]) {
            result.push(str.slice(left, right + 1));
            left--;
            right++;
        }

        // Even length palindromes
        left = center;
        right = center + 1;

        while (left >= 0 && right < str.length && str[left] === str[right]) {
            result.push(str.slice(left, right + 1));
            left--;
            right++;
        }
    }

    console.log(result);
}
// subPalindrome("brasa")




function sub(str){
    let result = [];
 
    for (let i = 0 ; i<str.length ; i++){
        for (let j= i+1 ; j < str.length ; j++){
            if (str[i] === str[j] ){
                   let arr = [];
                   let brr = [];
               // console.log(i,j)
                for (let k = i ; k <=j ; k++){
                  // arr.push(k) ;  // pushing value of k not character
                   arr.push(str[k]);
                }
                for  (let l = j ; l>=i ; l-- ){
                    brr.push(str[l])
                }
            let isPalindrome = true;
                for (let x = 0; x < arr.length; x++) {
                    if (arr[x] !== brr[x]) {
                        isPalindrome = false;
                        break;
                    }
                }

                if (isPalindrome) {
                    result.push(arr.join(""));
                }
            }
        }
    }

    console.log(result);
}
sub("bradarasdmadama")