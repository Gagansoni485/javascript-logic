function repeatString(str , n){
    let  result = [] ;
    for (i =0 ; i< n ;i++){
        result.push(str)
    }
    let answer = result.join("")
   console.log(answer) ;
}
repeatString("abcud" ,5 )