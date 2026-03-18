import { useState } from "react";

const ExpenseForm = ({onAdd}) => {
    const [title ,settitle]=useState("");
    const[amount, setAmount]=useState("");
    const [category, setCategory]=useState("Food");
    const [date, setDate]=useState("");
    const handleSubmit=(e)=>{
        e.preventDefault();
        
        const newExpense={
            id:Date.now(),
            title,
            amount:Number(amount),
            category,
            date,
        };/*
        When object key and variable name are same:

        => title: title

        can be shortened to:

        title

        This is called Object Property Shorthand. 
    */
        onAdd(newExpense);
        settitle("");
        setAmount("");
        setCategory("Food");
        setDate("");
        console.log("Expense added:", newExpense);

    }
    return(
        <div className="bg-blue-400 p-3 rounded-xl ">
            <h2 className="">Add New Expense</h2>
            <form className="flex justify-between gap-4 mt-4 "
            onSubmit={handleSubmit}>

                <input type="text" placeholder="Title"
                className="rounded p-2"         
                value={title} 
                onChange={(e)=>settitle(e.target.value)}/>

                <input type="number" placeholder="Amount"
                className="rounded p-2"
                value={amount}
                onChange={(e)=>setAmount(e.target.value)}
                
                />
                <select 
                className="rounded p-2"
                value={category}
                onChange={(e)=>setCategory(e.target.value)}
                >
                    <option>Food</option>
                    <option>Travel  </option>
                    <option>Shopping</option>
                    <option>Bills</option>
                    <option>Others</option>

                </select>

                <input type="date" 
                className="rounded p-2"
                value={date} 
                onChange={(e)=>setDate(e.target.value)}/>
                
                <button type="submit" className="rounded px-2 bg-green-500 text-white">Add Expense</button>
            </form>
        </div>
    )
}
export default ExpenseForm;