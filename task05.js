function  resultReport( marks ) {
    const result={}
    if(Array.isArray(marks)===true){
        let totalScore=0;
        let passCount=0;
        for(let mark of marks){
            totalScore+=mark;
            if(mark>=40){
                passCount++;
            };
        };
        let avgScore=totalScore/marks.length;
        const failCount=marks.length-passCount;
        if(marks.length===0){
            avgScore=0;
        }
        result.finalScore=Math.round(avgScore);
        result.pass=passCount;
        result.fail=failCount;
        return result;
    };
    return 'Invalid';
};

const marks=100;
const r=resultReport(marks);
console.log(r);
