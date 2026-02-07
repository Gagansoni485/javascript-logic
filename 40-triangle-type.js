function triangle(side1 ,side2 ,side3){
    if(side1 === side2 && side2 === side3){   // side1 =side2 -> true but , true === side3(5) -> false
        console.log("Equilateral triangle");
    }
    else if ( side1 === side2 && side2 !== side3 || side1 !== side2 && side2 === side3 || side1 === side3 && side1 !== side2){
        console.log("isosceles triangle");
        }
        else{
            console.log("scalene triangle");
        }
}
triangle(5,5,5) ;