// function transpose(arr){
//     let numberOfColumn = arr[0].length ;
//     let numberOfRows  = arr.length ;
//       let result ;
//     for (i = 0 ; i<numberOfRows ; i++){
//         for (j =0 ; j<numberOfColumn ; j++){
//            // console.log(arr[i][j])   // looping on each and every element
//             if(!result[j]){
//                 result[j] = [];
//             }
//             result [j][i] = arr[i][j]      
//           }
//     }
//     return result ;
// }
 
// transpose([[3,4,5] ,[21,6,7]])



function transposeMatrix(inputArray) {
    const numberOfRows = inputArray.length;
    const numberOfColumns = inputArray[0].length;

    const result = [];

    for(let i = 0; i < numberOfRows; i++) {
        for(let j = 0; j < numberOfColumns; j++)
        {
            console.log(inputArray[i][j]);
            if(!result[j]) {
                result[j] = [];
            }

            result[j][i] = inputArray[i][j]
        }
    }

    return result;
}

const inputMatrix = [ [3, 4, 8], 
                      [5, 6, 9]  ];

console.log(transposeMatrix(inputMatrix));