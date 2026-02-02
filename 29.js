function perfectNumber(n){
    let arr = []
    let sum =0 ;
    for (let i =1 ; i<n ; i++){
        if (n%i === 0){
            arr.push(i);
        }
    }
    for (let j = 0 ; j<arr.length ; j++){
        sum = sum + arr[j];
    }
    if(sum === n){
        console.log(n ,": is a perfect number")
    }
    else{
        console.log(n ,": is not a perfect number")
    }
}
perfectNumber(6)