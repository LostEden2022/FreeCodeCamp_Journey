
// simplified version
function confirmEnding(string1,string2) {
    return string1.substring(string1.length - string2.length) === string2;
}

/*
function confirmEnding(string1,string2) {
    if (string1.substring(string1.length - string2.length) === string2) {
        return true;
    } else
        return false;
}
 */



//test
console.log(confirmEnding("Bastion", "n"));
console.log(confirmEnding("Congratulation", "on"));
console.log(confirmEnding("Connor", "n"));
console.log(confirmEnding("Walking on water and developing software from a specification are easy if both are frozen", "specification"));
console.log(confirmEnding("He has to give me a new name", "name"));
console.log(confirmEnding("Open sesame", "same"));
console.log(confirmEnding("Open sesame", "sage"));
console.log(confirmEnding("Open sesame", "game"));
console.log(confirmEnding("If you want to save our world, you must hurry. We don't know how much longer we can withstand the nothing", "mountain"));
console.log(confirmEnding("Abstraction", "action"));


