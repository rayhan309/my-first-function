// <=--------------------------------=>gor<=-------------------------------------------------=>

function rayhan (fahim) {
    // console.log(fahim)
    const evenNumber = []
    for (const fahims of fahim) {
        // console.log(fahims)
        if (fahims % 2 === 0) {
            // console.log(fahims)
            evenNumber.push(fahims)
        }
    }
    let sum = 0;
    for (const faijur of evenNumber) {
        sum = sum + faijur;
    
    }
    const mama = evenNumber.length;
    const mami = sum / mama;
    // console.log(mama)
    console.log(mami)
    // console.log(evenNumber)
    // console.log(sum)
    return mami;
}

const faijur = [52, 63, 85, 14, 87, 31, 72, 48];
const last = rayhan(faijur);
console.log('it,s all number in sum :', last)

