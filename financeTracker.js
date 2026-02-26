// Phase 1: Variables
const MonthlyIncome=9000;
const SavingGoal=4000;
const Expenses=[1200, 100, 50, 200, 80];
// Phase 2: Function
function CalculateTotalExpenses(Expenses){
    let total=0;
    for(let i=0; i<Expenses.length; i++){
        total+=Expenses[i];
    }
    return total;
}
// Calculate totals FIRST
const totalExpenses = CalculateTotalExpenses(Expenses);

const RemainingBalance = MonthlyIncome-totalExpenses;
// Phase 3: Conditions
if ( RemainingBalance >= SavingGoal) {
  console.log(" Success: You are meeting your savings goal!");
} else if (RemainingBalance > 0 && RemainingBalance < SavingGoal) {
  console.log(" Warning: Consider cutting your budget to meet your savings goal.");
} else {
  console.log(" Critical: Your expenses exceed your income!");
}
// Phase 4: Optimization Function
function evaluateSpending(Expenses){
    if( Expenses > MonthlyIncome*0.2){
        return "High Expense";}
        else{
            return "Normal Spending";}
}
for(let i=0; i<Expenses.length; i++){
    console.log(
    `Expense ${i + 1} (${Expenses[i]}):`,
    evaluateSpending(Expenses[i])
  );
}