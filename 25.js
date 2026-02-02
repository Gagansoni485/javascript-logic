function countCharacters(str){
    let count = 0;

    for (let i = 0; i < str.length; i++) {
        if (str[i] === "a" || str[i] === "A") {
            count += 1;
        }
    }

    console.log("a:", count);
}

countCharacters("Gagan");





function cc(input) {
    let freq = {};   // object { g:2 , a:2 , n:1} , g,a,n are keys

    for (let i = 0; i < input.length; i++) {
        let ch = input[i];

        if (freq[ch]) {
            freq[ch]++; // if frequency object has character, increase it by 1
        } else {
            freq[ch] = 1;  // if not frequency = 1
        }
    }

    for (let key in freq) {   /// mapping the key {g,a,n}
        console.log(key + ":" + freq[key]);
    }
}

cc("GOVERNMENT ENGINEERING COLLEGE");
