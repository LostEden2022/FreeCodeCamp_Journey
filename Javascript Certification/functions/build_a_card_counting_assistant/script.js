// Using switch, case, break...
/*
let count = 0;

function cardCounter(card) {
    switch (card) {
        case 2:
        case 3:
        case 4:
        case 5:
        case 6:
            count ++;
            break;
    }
    switch (card) {
        case 10:
        case "J":
        case "Q":
        case "K":
        case "A":
            count--;
            break;
    }
    if (count > 0) {
        return count + " " + "Bet";
    } else {
        return count + " " + "Hold"
    }
}
*/

// Using if, else if

let count = 0;

function cardCounter(card) {
    if (card === 2) {
        count++;
    } else if
    (card ===3) {
        count++;
    } else if
    (card === 4) {
        count++;
    } else if
    (card === 5) {
        count++;
    } else if
    (card === 6) {
        count++;
    } else if
    (card === 10) {
        count--;
    } else if
    (card === "J") {
        count--;
    } else if
    (card === "Q") {
        count--;
    } else if
    (card === "K") {
        count--;
    } else if
    (card === "A") {
        count--;
    }
    if (count > 0) {
        return count + " " + "Bet";
    } else {
        return count + " " + "Hold"
    }
}


//test
console.log(cardCounter(2));
console.log(cardCounter(3));
console.log(cardCounter(4));
console.log(cardCounter(5));
console.log(cardCounter(6));
