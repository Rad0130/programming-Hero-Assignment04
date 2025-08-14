function totalFine(fare){
    if(fare>0 && typeof fare==='number'){
        const totalFine=fare+fare*(20/100)+30;
        return totalFine;
    }
    return 'Invalid'
};



function  onlyCharacter( str ) {
    if(typeof str==='string'){
        let result=''
        for(let i=0; i<str.length; i++){
            if(str[i]!=' '){
                result+=str[i];
            };
        };
        return result.toUpperCase();
    };
    return 'Invalid';
};




function  bestTeam( player1, player2 ) {
    if(typeof player1==='object' && typeof player2==='object'){
        player1Report=player1.foul+player1.cardY+player1.cardR;
        player2Report=player2.foul+player2.cardY+player2.cardR;
        if(player1Report<player2Report){
            return player1.name;
        };
        if(player2Report<player1Report){
            return player2.name;
        }
        else{
            return 'Tie';
        };
    };
    return 'Invalid';
};



function  isSame(arr1 , arr2 ) {
    if(Array.isArray(arr1) && Array.isArray(arr2)){
        if(arr1.length===arr2.length){
            for(let i=0; i<arr1.length; i++){
                if(arr1[i]!=arr2[i] || (arr1[i]===undefined && arr2[i]===null) || (arr1[i]===null && arr2[i]===undefined) || typeof arr1[i]!=typeof arr2[i]){
                    return false;
                };
                if(arr1[i]===null && arr2[i]===null || arr1[i]===undefined && arr2[i]===undefined){
                    return true;
                };
            };
            return true;
        }
        return false;
    }
    return 'Invalid';
};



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