function areaOfrectangle(length , breadth){
           if (length <0 ){
               length = -1*length;
               console.log("length should be positive :" ,length);
           }
           if (breadth <0 ){
               breadth = -1*breadth;
               console.log("breadth should be positive :" ,breadth);
           }
           console.log("area is :" , length*breadth)
          }
     

areaOfrectangle(5,6) ;
areaOfrectangle(-4 ,  8) ; // area negative me ?