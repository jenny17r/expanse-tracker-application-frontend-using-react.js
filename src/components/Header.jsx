const Header=()=>{
    const today = new Date().toLocaleDateString();
  return(
    <div className="flex justify-between items-center  bg-red-300 sticky top-0 p-2 rounded-xl shadow-md">
         <h1 className="text-3xl font-bold text-center ">
          Expense Tracker
        </h1>
        <p className="text-gray-700 ">{today}</p>
    </div>
  )
}
export default Header;