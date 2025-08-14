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

const r=onlyCharacter(true);
console.log(r);