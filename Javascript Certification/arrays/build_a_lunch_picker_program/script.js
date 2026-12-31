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
console.log(addLunchToStart(["Burger", "Sushi"], "Pizza"));

function removeLastLunch(array) {
    if (array.length === 0) {
        console.log("No lunches to remove.");
        return array;
    }
    const lastLunchPop = array.pop()
    console.log(`${lastLunchPop} removed from the end of the lunch menu.`);
    return array;
}

//test
console.log(removeLastLunch([]));
console.log(removeLastLunch(["Stew", "Soup", "Toast"]));
console.log(removeLastLunch(["Sushi", "Pizza", "Noodles"]));