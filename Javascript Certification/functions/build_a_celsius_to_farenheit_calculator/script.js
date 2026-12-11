// regular function
/*
function convertCtoF(celsius) {
    return (celsius * (9 / 5) + 32);
}
 */

// arrow function
const convertCtoF = (celsius) => (celsius * (9 / 5) + 32);


// test values
console.log(convertCtoF(-30));
console.log(convertCtoF(-10));
console.log(convertCtoF(0));
console.log(convertCtoF(20));
console.log(convertCtoF(30));
