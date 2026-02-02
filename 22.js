function Armstrong(n){
    let str = n.toString() ; 
    let result = 0 ;
    for ( let i= 0  ; i <str.length ; i++){
        result = result + str[i]**str.length ;
    }
    if (str ==+ result){
        console.log(n , "is an armstrong number") ;
    }
    else{
        console.log("Not an Armstrong number") ; 
    }
}
Armstrong(370) ;
Armstrong(92727)