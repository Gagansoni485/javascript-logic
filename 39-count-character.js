function charCount(str , char){
    let count = 0 ;
    for ( let i =0  ; i<str.length ; i++){
        if(str[i] === char || str[i] === char.toUpperCase()){
            count +=1 ;
        }
    }
         console.log(count) ;
    
}
charCount("I Am gagan soni " , "a") ;
