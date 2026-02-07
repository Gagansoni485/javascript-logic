
// if string is not there

// let arr = [0,78 ,-4298 ,9];
// let i ; 
// let max = arr[0] ;
// for (i= 0 ; i < arr.length ; i++){
//       if (typeof(arr[i]) !== "number"){
//         console.log ("array should contain only numbers") ;
//         break ;
//     }
        
//         else if(arr[i] >= max){
//         max = arr[i] ; 
//     }
    
// }
// console.log("max value of array is : " , max) ;





 // if string is there

 let arr = [0,"sgsgsg" ,-4298 ,9];
let i ; 
let valid  = true ; 
let max = arr[0] ;
for (i= 0 ; i < arr.length ; i++){
      if (typeof(arr[i]) !== "number"){
        console.log ("array should contain only numbers") ;
        valid = false ;
        break ;
    }
        
        else if(arr[i] >= max){
        max = arr[i] ; 
    }
    
}
if(valid){
    console.log("max value of array is : " , max) ;
}
