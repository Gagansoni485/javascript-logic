function wordOccurence(str , toFind){
    let result = [] ;
    for (i =0 ; i<str.length ; i++){
        if (str[i] === toFind[i]){
            result.push(i);
            return ;
        }
        console.log(result);
    }
}
wordOccurence("is that it is" , "is")