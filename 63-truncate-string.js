function truncateString(str, maxLength){

    let result = "";

    if(str.length <= maxLength){
        console.log(str);
        return;
    }

    for(let i = 0; i < maxLength; i++){
        result += str[i];
    }

    result += "...";

    console.log(result);
}

truncateString("hello this is truncate string problem", 10);
