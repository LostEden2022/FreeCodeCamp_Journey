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

function removeFirstLunch(array) {
    if (array.length === 0) {
        console.log("No lunches to remove.");
        return array;
    }
    const firstLunchShift = array.shift();
    console.log(`${firstLunchShift} removed from the start of the lunch menu.`);
    return array;
}

//test
console.log(removeFirstLunch([]));
console.log(removeFirstLunch(["Salad", "Eggs", "Cheese"]));
console.log(removeFirstLunch(["Sushi", "Pizza", "Burger"]));

function getRandomLunch(array) {
    if (array.length === 0) {
        console.log("No lunches available.");
        return array;
    }
    const randomIndex = Math.floor(array.length * Math.random());
    console.log(`Randomly selected lunch: ${array[randomIndex]}`);
    return array;
}

//test
console.log(getRandomLunch([]));
console.log(getRandomLunch(["Pasta", "Pizza", "Sushi", "Tacos"]));

function showLunchMenu(array) {
    if (array.length === 0) {
        console.log("The menu is empty.");
        return array;
    }
    const menuItems = array.join(", ")
    console.log(`Menu items: ${menuItems}`);
    return array;
}

//test
console.log(showLunchMenu([]));
console.log(showLunchMenu(["Greens", "Corns", "Beans"]));
console.log(showLunchMenu(["Pizza", "Burger", "Fries", "Salad"]));