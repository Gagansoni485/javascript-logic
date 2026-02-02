// function primenumbers (n){
//     for(i =1 ; i<=n ; i++){
//         if (n% i === 0 &&  i=== n && i === 1){    // yeh kya bakchodi hai , i=1 and i=n(n!=1) yeh kaise ho sakta hai
//             console.log (n , "is a prime number")
//         }
//         else {
//             console.log( n ,"is not a prime number")
//         }
//     }
// }
// primenumbers(6)




function primenumbers(n) {
    if (n <= 1) {
        console.log(n, "is not a prime number");
        return;
    }

    for (let i = 2; i < n; i++) {
        if (n % i === 0) {
            console.log(n, "is not a prime number");
            return;
        }
    }

    console.log(n, "is a prime number");
}

primenumbers(23);


let string = "gagan soni"
console.log(string[5])