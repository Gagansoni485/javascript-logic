// Random Number
const maxNumber = 5
const MaxNumber = 5
console.log(Math.floor(Math.random()*maxNumber) )   // math.floor integer dega  , between 0 and 4 

console.log(Math.floor(Math.random()*MaxNumber +1))  // between 1 and 5

let i =0 ;
while(i <20){
    console.log(Math.floor(Math.random()*MaxNumber +1))
    i++ ;
}



let maximumNumber = 11 ;
let minimumNumber = 21 ;
console.log("Betweeen 11 and 21")
let j= 0 ;
while(j<20){
    console.log(Math.floor(Math.random()*(maximumNumber - minimumNumber)+ minimumNumber));
    j++ ;
}