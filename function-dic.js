
// *24/09/2025----------budth bar--------------=>1: pramiter,  2:return, 3: condisonale return <=----------------------------------just low   




function rayhan(){
    console.log('mama tumi bari jao');
    console.log('na mama ami jabo na');
    console.log('na tor jaite hobe');
}

// call the function
rayhan()


console.log('mama:--------------------')
function faijur(){
    for (let  i = 0; i <= 20; i++) {
        if (i % 2 === 0){
            console.log('faijur', i)
        }
            
    }
}

// call the function
faijur()


















function name(params, price) {
    const totale = params + price;
    const mot = totale / 3;
    const totalePrice = mot
    console.log('mot:', mot)
    return mot;
}
const pa = 100;
const mama = name(pa, 50)
console.log('mama:', mama)





















function odd(a, b) {
    if (a < 10) {
        console.log('i dont no:')
    }
    return a + b;
}

const baba = odd(16, 50)
console.log('baba:', baba)