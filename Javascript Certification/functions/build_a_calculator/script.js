// simplified function, regular function
function calculateSum(num1, num2) {
    return num1 + num2;
}

console.log(calculateSum(2, 5));
console.log(calculateSum(10, 10));
console.log(calculateSum(5, 5));

function calculateDifference(num1, num2) {
    return num1 - num2;
}

console.log(calculateDifference(22, 5));
console.log(calculateDifference(12, 1));
console.log(calculateDifference(17, 9));

function calculateProduct(num1, num2) {
    return num1 * num2;
}

console.log(calculateProduct(13, 5));

function calculateQuotient(num1, num2) {
    if (num2 === 0) {
        return ("Error: Division by zero");
    } else {
        return (num1 / num2);
    }
}

// Alternate solution: Using Ternary Operator
// return num2 === 0 ? "Error: Division by zero" : num1 / num2;

console.log(calculateQuotient(7, 11));
console.log(calculateQuotient(3, 0));

function calculateSquare(num) {
    return num ** 2;
}

console.log(calculateSquare(2));
console.log(calculateSquare(9));

// bonus, cube
function calculateCube(num) {
    return Math.pow(num, 3);
}
console.log(calculateCube(3));

function calculateSquareRoot(num) {
    return Math.sqrt(num);
}

console.log(calculateSquareRoot(25));
console.log(calculateSquareRoot(100));

// bonus, cube root
function calculateCubeRoot(num) {
    return Math.cbrt(num);
}
console.log(calculateCubeRoot(27));

// regular function format
/*
function addTwoAndSeven() {

    return (2 + 7);
}
console.log(addTwoAndSeven());

function addThreeAndFour() {
    return (3 + 4);
}
console.log(addThreeAndFour());
*/

// arrow-function format
/*

const addTwoAndSeven = () => (2 + 7);
console.log(addTwoAndSeven());

const addThreeAndFour = () => (3 + 4);
console.log(addThreeAndFour());

 */
