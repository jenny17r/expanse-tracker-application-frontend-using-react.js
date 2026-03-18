import { useState } from 'react'

import  Header from './components/Header'
import ExpenseForm from './components/expenseForm';
import ExpenseList from './components/expenseList';
import Expensesummary from './components/expensesummary';
import Expensefilter from './components/expensefilter';
function App() {

const [expenses, setExpenses] = useState([]);
const [filter, setFilter] = useState("All");
const addExpense=(expense)=>{
   setExpenses([...expenses,expense]);
}
const delExpense=(id)=>{
    setExpenses(expenses.filter((expense)=> expense.id!=id));
   }
const filteredExpenses= 
  filter==="All" ? expenses : expenses.filter((expense)=> expense.category===filter);
  return (
    <div className="min-h-screen bg-gray-100 ">
      <div className='max-w-6xl mx-auto p-4 bg-blue-100 flex flex-col gap-4' >
       <Header/>
       <ExpenseForm onAdd={addExpense}/>
       <Expensefilter filter={filter} setFilter={setFilter}/>
       
   <ExpenseList expenses={filteredExpenses} ondel={delExpense}/>
       
       <Expensesummary expenses={filteredExpenses}/>

      </div>
    </div>
  );
}

export default App;