function camelCase(string){
    let str2 = string.split(" ").join("");
    console.log(str2);
}
camelCase("hello this is gagan");



function camelCase(string){

    let words = string.split(" ");

    let result = words[0]; // first word stays small

    for(let i = 1; i < words.length; i++){

        let word = words[i];

        // capitalize first letter
        result += word[0].toUpperCase() + word.slice(1);  // slice after first index
    }

    console.log(result);
}

camelCase("hello this is gagan");



