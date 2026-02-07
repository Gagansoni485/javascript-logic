


function occurence(arr){
    let result = {};

    for (let i = 0; i < arr.length; i++){
        if(result[arr[i]]){
            result[arr[i]]++;
        } else {
            result[arr[i]] = 1;
        }
    }

    for (let key in result){
        console.log(key, ":", result[key]);
    }
}
occurence([1,1,1,4,5,67,66,6,7,77,9,2,4,4,4,4])
