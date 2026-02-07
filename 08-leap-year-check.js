function leapYear(year){
    if (year == 1700 || year == 1800 || year == 1900){
        console.log("These are exceptions and not leap years")
    }
    else if(year%4 === 0){
       return true ;
    }
    else {
        return false ; 
    }
}
leapYear(2025) ;


// 2nd method 

function isLeap(year){
    if (year%4 === 0){
        return true ;
    }
     return false ;
    
}
isLeap(2028) 

