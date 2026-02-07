function IsEqual ( arr1 ,arr2){
    if (arr1.length !== arr2.length){
        console.log("array must have same length");
        return ;
    }
    for( i= 0; i< arr1.length ; i++){
        if (arr1[i] !== arr2[i]){
            console.log("arrays are not same");
            return ;
    }
}
console.log("arrays are same") ;
}
IsEqual([1,2,3] , [1,3,2]) ;