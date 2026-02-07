function median(arr){

    arr.sort((a,b) => a-b); 

    if(arr.length % 2 !== 0){

        let num = Math.floor((arr.length - 1) / 2);
        console.log(arr[num], "is the median");

    }
    else if(arr.length % 2 === 0){

        let num1 = Math.floor((arr.length - 1) / 2); 
        let n1 = arr[num1];

        let num2 = num1 + 1;
        let n2 = arr[num2];

        console.log((n1 + n2) / 2, "is the median of the array"); 
    }
}

median([3,5,7,9,2,1]);
