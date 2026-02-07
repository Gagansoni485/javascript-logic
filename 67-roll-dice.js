const prompt = require('prompt-sync')() ;

// let numberOfDice =  Number(prompt("what is the Number of the Dice : "))
// let  numberOfSides = prompt("what is the number of the sides in the dice : " )

// let result =[] ;

// for (let i =0 ; i < numberOfDice ; i++){
//      let output = (Math.floor(Math.random()*numberOfSides +1))
//      result.push(output) ;
// }
// console.log(result)



let DiceNumber = Number(prompt("what is the Number of the Dice : ")) 
let dice1Sides = Number(prompt("Enter number of sides for dice 1:"));
let dice2Sides = Number(prompt("Enter number of sides for dice 2:"));

let result =[] ;

for (let i =0 ; i < DiceNumber ; i++){
     let output = (Math.floor(Math.random()*dice1Sides +1))
     result.push(Math.floor(Math.random() * dice2Sides) + 1);
     result.push(output) ;
}
console.log(result)