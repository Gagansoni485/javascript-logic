// function average(arr){
//     let sum =0 ;
//     let avg = 0;
//     if (arr.length === 0){
//          console.log("array should contain at least one number ") ;
//     }
//     for (let i = 0; i < arr.length ; i++){
//         if (typeof arr[i] !== "number"){
//         console.log("array should contain numbers") ;
//         return ;
//     }
//         sum=  sum + arr[i] ; 
//     }
//      avg = sum / arr.length;
//     console.log("average of array is :" , avg) ;
// }
// average([]) ;




function average(arr){
    let sum = 0;
    let avg = 0;

    if (arr.length === 0) {
        console.log("array should contain at least one number");
        return;
    }

    for (let i = 0; i < arr.length; i++){
        if (typeof arr[i] !== "number") {
            console.log("array must have numbers only");
            return;
        }

        sum = sum + arr[i];
    }

    avg = sum / arr.length;
    console.log("average of array is :", avg);
}

average([]);
