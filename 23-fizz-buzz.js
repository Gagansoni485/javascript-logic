function FizzBuzz(n){
//    const inputs = [] ;
//    while (n>0){
//     let number  = n % 10 ; // last digit which is the remainder
//     n = Math.floor(n/10) ;   // divides the number by 10 reduces it lengths by 1 , keep the remaining one for ex = Math.floor(153/10) = 15
//     inputs.push(number) ;
// }
 //  console.log(inputs)
  

  for (let i = 1; i <= n; i++) {

    if (i % 3 === 0 && i % 5 === 0) {
      console.log("FizzBuzz");   // i = fuzz galat , bhyii print karana hai assign nhi karna
    }
    else if (i % 3 === 0) {
      console.log("Fizz");
    }
    else if (i % 5 === 0) {
      console.log("Buzz");
    }
    else {
      console.log(i);
    }

  }
}

FizzBuzz(36);

// Don’t redeclare loop variables

// Strings ≠ variables

// "Fizz" ✅
// Fizz ❌ (undefined)


// Check most specific condition first

// 3 && 5 → 3 → 5


// FizzBuzz prints, it doesn’t replace numbers