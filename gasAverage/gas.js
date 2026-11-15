// Brian Gudiel 11/15/2026
"use strict";

let username = prompt("I would like your name please.");

// will check if the user clicked cancel
if (username !== null) {

    username = username.trim();

    // will keep asking if left blank
    while (username === "") {
        username = prompt("You can't leave this part blank. Tell me your name please.");

        if (username === null) {
            break;}
    }

    if (username !== null) {
        CalcGasAvg(username);
    } else {
        alert("First you didn't enter a name, and now you hit cancel?");
    }

} else {
    alert("You clicked Cancel!");
}


// the function made to calcuate gas average
function CalcGasAvg(username) {

    let count = 0;
    let total = 0;
    let average = 0;

    let gasInput = prompt("Enter your first week's gas total (Type -1 to end it):");

    let gasAmount = Number(gasInput);

    // will loop unless -1 is entered
    while (gasInput !== null && gasAmount !== -1) {

        if (gasInput === "" || gasAmount !== gasAmount || gasAmount < 0) {
            alert("Please enter a valid gas amount.");

        } else {
            total = total + gasAmount;

            count++;
        }

        gasInput = prompt("Enter your next week's gas total (Type -1 to end it):");

        gasAmount = Number(gasInput);
    }

    // will calculate the average 
    if (count > 0) {
        average = total / count;
    } else {
        average = 0;
    }

    // will show results
    if (count === 0) {
        alert(username + ", you didn't enter anything.");

    } else if (count === 1) {
        alert(username + "'s gas total is $" + average);

    } else {
        alert(username + "'s average weekly gas bill is $" + average);
    }

    // will show the number of entries
    alert("Total gas entries: " + count);

    return average;
}
// This admitly took me while.
