function even(str){
    console.log('how to str,', str)
    const odd = str.length;
    console.log(odd)
    if (odd % 2 === 0){
        console.log('even:', odd)
        return true;
    }
    else{
        console.log('odd:', odd)
        return false;
    }
}


const mama = even('gopalgonj');
console.log(mama);