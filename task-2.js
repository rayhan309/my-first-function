function rayhan(evenOdd) {
    console.log(evenOdd);
    if (evenOdd % 2 === 0) {
        let kaka = evenOdd * 2;
        console.log('even:', kaka)
        return kaka;
    }
    else if (evenOdd % 2 === 1){
        let kaha = evenOdd / 2;
        console.log('odd:', kaha)
        return kaha;
    }
}

const mama = 49;
const nana = rayhan(mama)
console.log(nana)