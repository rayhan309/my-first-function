const khadoks = ['rayhan', 'faijur', 'rayhan', 'roman', 'roman'];

const numbers = [54, 24, 62, 85, 64, 24, 85];

function rayhan (faijur) {
    console.log(faijur)
    const noKhadoks = [];
    for (const khadok of faijur) {
        // console.log(khadok)
        // noKhadoks.push(khadok)
        if (noKhadoks.includes(khadok) === false) {
            noKhadoks.push(khadok)
        }
    }
    console.log(noKhadoks)
    return noKhadoks;
}

const resive = rayhan(numbers)
console.log('rayhan is a not khadok :', resive)