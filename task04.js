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

const arr1={data: [2 , 5 , 6] };
const arr2=[2 , 5 , 6];
const r=isSame(arr1,arr2);
console.log(r);
