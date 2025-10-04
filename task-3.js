function make_avg(rayhan) {
    let sum = 0;
    for (const baba of rayhan) {
        if (baba % 2 === 1) {
            sum = sum + baba;
        }
    }
    return sum;
}

const arry = [12, 32, 45, 25, 85, 91]

const mama = make_avg(arry)
console.log(mama)