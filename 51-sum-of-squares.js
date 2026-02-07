function sumofnumbers(arr){
    let sum =0 ;
    for(let i =0 ; i<arr.length ; i++){
        sum = sum + arr[i]**2 ;
    }
    console.log(sum)
}
sumofnumbers([1,2,3])