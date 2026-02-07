let table_of ;
let table_till ;
let table ;

function Mtable (table_of , table_till){
    if (typeof(table_of) !== "number" || typeof(table_till) !== "number") {
        console.log("input must be a number") ;
    return ;
}
    for (i =1 ; i<=table_till ; i++){

        table = table_of * i ;
        console.log(table) ; 
    }
}
Mtable (16 , 17) ;


// more simple

function multiplicationTable(of , till){
    for (i=0 ; i <=till ; i++){
        console.log(`${of} * ${i} = ${i*of}`) ;  // template literals use backticks ` ` and ${} values as it is lene ke liye
    }
}
multiplicationTable(3 , 10) ;


// 3rd


function multTable(of , till){
    for (i = of ; i <=till*of ; i += of){ 
        console.log(i) ;
    }
   
}
console.log(multTable(5 , 12) );