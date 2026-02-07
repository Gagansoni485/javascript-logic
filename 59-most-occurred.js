function mostOccured(arr){
    let result = {}
    for (let i =0 ; i<arr.length ; i++){
        if(result[arr[i]]){
            result[arr[i]]++ ;
        }
        else{
            result[arr[i]] = 1 ;
        }
}
     let max = Object.keys(result)[0]; // first key

for (let key in result) {

    if (result[key] > result[max]) {   
        max = key;
    }
}

console.log(max)

    
}
mostOccured([1,4,4,4,5,67,66,6,7,77,9]);




function occured(arr){
    let max = arr[0] ;
    for (let i = 0 ; i < arr.length ; i++){
        if (max < arr[i]){
            max = arr[i]
        }
    }
    console.log(max)
}
occured([1,9,9,9,5,67,66,6,7,77,9])

