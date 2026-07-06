// Write your JavaScript here
function calculateChange() {
    const amountDue = parseFloat(document.getElementById("amount-due").value); // Get the amount due from the input field
    const amountReceived = parseFloat(document.getElementById("amount-received").value); // Get the amount recieved from teh input field
    let change = amountReceived - amountDue; // Calculate the change by subtracting the amount due from the amount received
    return change; // return the change
}


function displayChange(change) {
    var remainingChange = Math.round(change * 100); // Convert the change to cents and round it to the nearest whole number
    var changeBreakdown = [ // Create an array of objects representing the different denominations of change
        {name: document.getElementById("dollars-output"), value: 100},
        {name: document.getElementById("quarters-output"), value: 25},
        {name: document.getElementById("dimes-output"), value: 10},
        {name: document.getElementById("nickels-output"), value: 5},
        {name: document.getElementById("pennies-output"), value: 1}
    ]
    changeBreakdown.forEach(item => { // Loop through each denomitation of change and calculate how many of each denomination is needed to make up the total change
        const count = Math.floor(remainingChange / item.value);
        item.name.innerHTML = count;
        remainingChange -= count * item.value;
    });
    
}

function handleCalculateButtonClick() { // Define a function to hand the click event of the calculate button
    const change = calculateChange();
    displayChange(change);
    
}

document.getElementById("calculate-change").addEventListener("click", handleCalculateButtonClick); // Add an even listener to the calculate button that calls the handleCaluclatorButtonClick function when the button is clicked


