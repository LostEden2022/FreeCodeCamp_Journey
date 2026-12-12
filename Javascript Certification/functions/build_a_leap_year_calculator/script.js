function isLeapYear(year) {
    if (typeof year !== "number" || !Number.isSafeInteger(year) || Number.isNaN(year)) {
        return `${year} is not a valid  input or year.`;
    }
    if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
        return `${year} is a leap year.`;
    } else {
        return `${year} is not a leap year.`;
    }
}

// Test:
let year = 2024;
let result = isLeapYear(year);
console.log(result);