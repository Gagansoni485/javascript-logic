function MatrixMultiplication(M1 ,M2){
    let M1rows = M1.length ;
    let M1column = M1[0].length ;
    let M2rows = M2.length ;
    let M2column = M2[0].length;
   

    if (M1column !== M2rows){
        console.log("Multiplication of the matrinx is not possible") ;
        return ;
    }
    let result =[] ;
    for ( i = 0 ; i<M1rows ; i++){
         result[i] =[]
        for (j=0 ; j<M2column ; j++){

//             result[i][j] = M1[i][j]*M2[i][j] + M1[i][j+1]*M2[i+1]*[j];
//         }
//     }
//         console.log(result) ;

// }
 let sum = 0;
            for (let k = 0; k < M1column; k++) {
                sum += M1[i][k] * M2[k][j];
            }
            result[i][j] = sum;
        }
    }

    console.log(result);
}

  let M1 = [[2,3] ,[1,2]]
  let M2 = [[0,1] ,[1,0]]
  MatrixMultiplication(M1 ,M2)