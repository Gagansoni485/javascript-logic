// function sort(arr){
//     let min = arr[0];
//     let result =  [];
//     for (let i =0 ; i < arr.length ; i++){
//         for (let j= i+1; j<arr.length ; j++){
//             if(arr[j] <= min){
//                 min = arr[j] ;
//                 result.push(min) ;
//             }
//             else {
//                 result.push(arr[i]) ;
//             }
//         }
//         console.log(result) ;
//     }
// }
// sort([5,3,8,1,2]) ;


// sorting means swapping not pushing into another array ;


function sort(arr){
    for(i =0 ; i< arr.length ; i++){
        for (j = i+1 ; j<arr.length ; j++){
            if(arr[j] < arr[i]){
                let temp = arr[i] ;
                arr[i] = arr[j] ;
                arr[j] = temp ;
            }
        }
    }
    console.log(arr) 
}
console.log(sort([5,3,8,1,2])) ;