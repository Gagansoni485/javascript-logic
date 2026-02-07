function SimpleInterest(P ,R,T){
    let SI = (P*R*T)/100;
    SI = SI.toFixed(2)
    console.log("simple interest will be" , SI)
}
SimpleInterest(456976 , 9.755 , 5)
