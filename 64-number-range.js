function numberRange(start , end){
    let arr = [];
    for ( i = start ; i<=end ; i++){
        arr.push(i)
    }
    console.log(arr) ;
}
numberRange(-2 ,2)

// with recursion

function numberRange(start, end){

    // base case
    if(start > end){
        return [];
    }

    // recursive case
    let arr = numberRange(start + 1, end);

    // add current start at beginning
    arr.unshift(start);

    return arr;
}

console.log(numberRange(-2, 2));



