// Comp 648 JavaScript 1
// Extra Credit: Display each month and total loan amount
// Author: Brian Dinh



// Request user input for loan amount to borrow
let loanAmount = parseFloat(prompt('Enter the amount you would like to borrow'));
let interestRate = 5.9 / 100;
let months = 5;

let totalPaid = loanAmount;
// Loop through each month and calculate the loan amount with interest
for (let i = 1; i <= months; i++) {
    // apply interest
    loanAmount += loanAmount * interestRate;

    // print month-by-month amount
    console.log(`Month ${i}: $${loanAmount.toFixed(2)}`);
}

// total Cost of the loan after 5 months
console.log(`Total loan amount: $${loanAmount.toFixed(2)}`);