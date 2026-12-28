const lunches = [];
function addLunchToEnd(array, string) {
    array.push(string);
    console.log(`${string} added to the end of the lunch menu.`);
    return array;
}

//test
console.log(addLunchToEnd(lunches,"Tacos"));
console.log(addLunchToEnd(["Pizza","Tacos"],"Burger"));

function addLunchToStart(array, string) {
    array.unshift(string);
    console.log(`${string} added to the start of the lunch menu.`);
    return array;
}

//test
console.log(addLunchToStart(lunches, "Sushi"));
console.log(addLunchToStart(["Burger, "Sushi"], "Pizza"));