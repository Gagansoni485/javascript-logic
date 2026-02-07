let animals = ["dog" ,"cat" , "tiger" , "dog", "pig"]
console.log(animals.indexOf("tiger"))    // return the index of the element from the array , also case sensitive

console.log(animals.indexOf("owl")) // -1 , which denotes element is not present 

console.log(animals.indexOf("dog"))   // if same element is there it will return the index of the earliest one

console.log(animals.indexOf("tiger" ,2 ))   // tiger search krega starting from 2nd index  , return 2

// indexOf from left to right



console.log(animals.lastIndexOf("cat"))    // index   from  last
console.log(animals.lastIndexOf("cat" ,4 ))




// toString(converting array into string

const string = animals.toString();
console.log(string)
console.log(animals)   // don't change the original array

// join 

const withJoin = animals.join("--")
console.log(withJoin)
const withJoin1 = animals.join(",")  // doen't do anything for the last element
console.log(withJoin1)

const withJoin2 = animals.join(" is animal ")
console.log(withJoin2)


// slice


let arr = ["my" ,"name" ,"is" ,"gagan" ,"soni"]
const slicing = arr.slice(2,3) // return "is"(at index 2 ) , 3 is excluded
console.log(slicing)

const slicing1 = arr.slice(-4,-1);
console.log(slicing1)


// splice (also changes the original array)

// return the array which have been removed

let brr = ["1.67","56","6789","9","34","0"];
// const splicing = brr.splice(0,3);
// console.log(splicing , brr)

const splicing1 = brr.splice(3,0, "-");
console.log(splicing1)// nothing removed 0
console.log(splicing1 , brr)

// forEach

let crr = ["1.67","56","6789","9","34","0"];

crr.forEach(function(elem, index){    // not a callbackfunction
    console.log(elem , index)
})



// mapping