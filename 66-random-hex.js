function randomHex(){
    return Math.random().toString(16).  // for hexadecimal string
    slice(2,8). // returning the string of length 6 , from 2nd index to 8th index 
    padEnd(6,0) // if 6 letters is not there add fll the remaining space with 0{at last}
}
console.log(randomHex());