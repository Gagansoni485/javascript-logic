function powerOfTwo(n){
    if(n<1){
        console.log("input should be greater than 1");
        return ;
    }
    for (let i = 0 ; i<n ; i++){
        if(2**(i) === n ){
         console.log("can be obtained by power of two with 2 to the power ", i)
         return ;
        }
    }
    console.log("cannot be obtained by power of two ")
}
powerOfTwo(-1)