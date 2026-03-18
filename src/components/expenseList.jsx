const ExpenseList = ({ expenses,ondel }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md ">
      <h2 className="text-xl font-semibold mb-4">Expense List</h2>

      {expenses.length === 0 ? (
        <p className="text-gray-500">No expenses added yet.</p>
      ) : (
        <ul className="space-y-3">
          {expenses.map((expense) => (
            <li
              key={expense.id}
              className="flex justify-between items-center border p-3 rounded-md"
            >
              <div>
                <p className="font-medium">{expense.title}</p>
                <p className="text-sm text-gray-500">
                  {expense.category} • {expense.date}
                </p>
              </div>
              <div className="flex items-center gap-4">
                 <p className="font-semibold text-blue-600">
                ₹ {expense.amount}
                 </p>
                 <button onClick={() => ondel(expense.id)} 
              className="text-red-500 hover:text-red-700 border border-black-300 bg-gray-100 px-2 rounded-md">
                delete</button>
                </div>
             
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ExpenseList;