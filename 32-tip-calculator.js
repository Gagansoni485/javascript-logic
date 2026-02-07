function TipCalculator(Amount){
    let TipPercentage = [5,10,15] ;
    let TipAmount = [] ;
    for (let i =0 ; i< TipPercentage.length ; i++){
        let result = (Amount/100)*TipPercentage[i] ;
        TipAmount.push(result); ;
        //console.log(TipAmount);
    }
    console.log(TipAmount);
}
TipCalculator(13000)