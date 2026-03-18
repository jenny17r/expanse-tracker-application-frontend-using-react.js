const Expensefilter=({filter,setFilter})=>{
    return(
        <div className="flex gap-3 p-3 bg-white rounded-xl shadow ">
            <button className="bg-blue-500 text-white px-4 py-2 rounded"
             onClick={() => setFilter("All")}>All</button>
            <button className="bg-blue-500 text-white px-4 py-2 rounded"
             onClick={() => setFilter("Food")}>Food</button>
            <button className="bg-blue-500 text-white px-4 py-2 rounded
            " onClick={() => setFilter("Shopping")}>Shopping</button>
            <button className="bg-blue-500 text-white px-4 py-2 rounded
            " onClick={() => setFilter("Travel")}>Travel</button>
            <button className="bg-blue-500 text-white px-4 py-2 rounded
            " onClick={() => setFilter("Bills")}>Bills</button>
            <button className="bg-blue-500 text-white px-4 py-2 rounded
            " onClick={() => setFilter("Others")}>Others</button>
        </div>
    )

}

export default Expensefilter;