function totalFine(fare){
    if(fare>0 && typeof fare==='number'){
        const totalFine=fare+fare*(20/100)+30;
        return totalFine;
    }
    return 'Invalid'
};

const r=totalFine(552);
console.log(r);