const Expensesummary =({expenses})=>{
    //array.reduce((accumulator, currentValue) => { }, initialValue)
const totalAmount= expenses.reduce((total, expense) => total + expense.amount, 0);
    return(
        <div className="flex flex-row justify-between p-2 border border-green-300 border-rounded-xl bg-green-200 sticky bottom-0">
            <h2>total Amount Spent</h2>
            <p>{totalAmount}</p>

        </div>
    )
}
 export default Expensesummary;