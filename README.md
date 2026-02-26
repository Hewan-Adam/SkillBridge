Finance Tracker
A simple JavaScript program that calculates total expenses, remaining balance, and evaluates spending habits(high spending or normal spending).

 How to Run
1. Make sure Node.js is installed.
2. Open a terminal in the project folder.
3. Run:

   node financeTracker.js

 Example Bug & Fix

 The Bug

At first, the total expenses were calculated incorrectly because the loop used:         total = Expenses[i];
This line replaced the value of `total` during every loop iteration.
As a result, the program only kept the last expense instead of adding all expenses together.
For example, instead of getting the sum of all expenses, the final total became just the last number in the array.


 How I Found It

I added temporary debug logs inside the loop:

console.log("Adding:", expenseArray[i]);
console.log("Total now:", total);

This showed that the total was being reset each time, which revealed the problem.


The Fix

I changed the line to:                  total += expenseArray[i];
This correctly adds each expense to the running total instead of overwriting it.
After the fix, the total expenses are calculated correctly.
