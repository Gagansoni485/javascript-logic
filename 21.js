function swap (a,b){
    let temp  ; 
    temp  =  a ;
    a  = b ;
    b = temp ; 
    console.log("value of a" , a)
    console.log("value of b" , b)
}

swap(43 , 56)


// without varaible

function swap1(a,b){
    a = a + b ;
    b = a - b ; 
    a = a - b ; 
    console.log("value of a" , a) ;
    console.log("value of b" , b)
}
swap1(100 , 200)