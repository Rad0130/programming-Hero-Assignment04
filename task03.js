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

const player1={ name: "Brazil", foul: 5, cardY: 1, cardR: 0 };
const player2="France";

const r=bestTeam(player1, player2);
console.log(r);