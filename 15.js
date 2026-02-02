function factors(n){
      if (n<=0){
        console.log("Please enter a positive integer greater than zero") ;
      }
     for (i = 1 ; i <=n ; i++) {
        if (n % i === 0){
            console.log("factors are  :" , i)
        }
     }; 
}
factors(0) ;