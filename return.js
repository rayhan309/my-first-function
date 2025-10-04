function rayhan(numbers) {
    // console.log(numbers)
    const mama = [];
    let sum = 0;
    for (const number of numbers){
        // console.log(number)
        if (number % 2 === 0){
            mama.push(number);
            // console.log('evenNumber:', number)
        }
        else {
            console.log(number)
            sum = sum + number;
        }
    }
    console.log('totale:', sum)
    return mama;
};

let inP = [10, 19, 54, 33, 63, 87]
const ret = rayhan(inP)

console.log(ret)


let rahan = [55, 24, 74, 79, 56, 21];
const faijur = rayhan(rahan)
console.log(faijur)