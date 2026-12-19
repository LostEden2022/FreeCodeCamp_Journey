function truncateString(string, number) {
    if (string.length > number) {
        return string.slice(0, number) + "...";
    } else if
    (string.length <= number) {
        return string;
    } else
        return `Either ${string} or ${number} is not a valid input.`
}

//test
console.log(truncateString("string", 2));