function pyramid(n){
     for ( let  i = 1 ; i<=n ;  i++){
        let line = "";
        for (let j = 1 ; j<=i; j++){
            line = line + j ;
        }
         console.log(line) ;
     }
}
pyramid(5)



function pyramid(n) {
  for (let i = 1; i <= n; i++) {
    let line = "";

    // increasing part: 1 → i
    for (let j = 1; j <= i; j++) {
      line = line + j;
    }

    // decreasing part: i-1 → 1
    for (let j = i - 1; j >= 1; j--) {
      line = line + j;
    }

    console.log(line);
  }
}

pyramid(5);



function pyramid(n) {
  for (let i = 1; i <= n; i++) {
    let line = "";

       for (let s = 1; s <= n - i; s++) {
      line = line + " ";
    }

    // increasing part: 1 → i
    for (let j = 1; j <= i; j++) {
      line = line + j;
    }

    // decreasing part: i-1 → 1
    for (let j = i - 1; j >= 1; j--) {
      line = line + j;
    }

    console.log(line);
  }
}

pyramid(5);



//  4 spaces + 1
//  3 spaces + 12 + 1 (reverse)
//  2 spaces + 123 + 21
//  1 spaces + 1234 + 321
//  0 spaces + 12345 + 4321