import axios from 'axios';
import React, { useEffect, useState } from 'react'
import {ToastContainer, toast} from 'react-toastify';

export default function App() {
  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: "default",
  });
  const [transactions, setTransactions] = useState([]);


  const handleChange = (e) => {
    setForm({
      ...form, [e.target.name]: e.target.value
    })
  }

  //get all transactions


  useEffect(() => {
    const getTransactions = async () => {
      try {
        const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";
        const res = await axios.get(`${API_URL}/transactions`);
        console.log(res.data);
        setTransactions(res.data);
      } catch (err) {
        console.log(err);
      }
    }
    getTransactions();

  }, [])

  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      console.log(form);
      if(form.title === "" || form.amount === "" || form.category === "default"){
        toast.warn("Please fill all the fields");
        return;
      }
      const numericAmount = parseFloat(form.amount);
      const finalAmount = form.category === 'Expense' ? -Math.abs(numericAmount) : Math.abs(numericAmount);
      const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";
      const res = await axios.post(`${API_URL}/transactions`, {
        title: form.title,
        amount: finalAmount,
        category: form.category,
      })
    
      setTransactions([...transactions, res.data])
      toast.success("Transaction added successfully");

      setForm({
        title: '',
        amount: '',
        category: 'default',

      })
    } catch (err) {
      console.log(err);
    }


  }

  const handleDelete = async (id) => {
    try {
      const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";
      const res = await axios.delete(`${API_URL}/transactions/${id}`);
      console.log(res.data)
      setTransactions(transactions.filter((item) => item._id !== id));


    } catch (err) {
      console.log(err);
    }
  }

  const expense = transactions.filter((item) => item.amount < 0).reduce((acc,item)=>acc + item.amount, 0 );
  const income = transactions.filter((item) => item.amount > 0).reduce((acc,item)=>acc + item.amount, 0 );
  
  const savings = income + expense;
  return (
    <>
      <ToastContainer />
      <h1 className='text-3xl font-bold text-center'>Expense Tracker</h1>
      <p className='text-center'>Welcome to the Expense Tracker!</p>
      <div className="flex justify-center items-center">
      <div className='flex flex-col px-4  shadow-2xl rounded-2xl bg-neutral-100 w-120 mt-4 py-2'>
        <h2 className='text-2xl font-bold text-center mt-2'>Add Transaction</h2><br />
        <form className='flex flex-col' action="" onSubmit={handleSubmit}>
          
          <div >
          <input className='w-full px-2 py-1 rounded-md border border-blue-600' type="text" placeholder='Title' name='title' value={form.title} onChange={handleChange} /><br /><br />
          </div>
          <div>
          <input className='w-full px-2 py-1 rounded-md border border-blue-600' type="number" placeholder='Amount' name='amount' value={form.amount} onChange={handleChange} /><br /><br />
          </div>
          <div>
          <select className='w-full px-2 py-1 rounded-md border border-blue-600'  name="category" id="category" value={form.category} onChange={handleChange}>

            <option value="default">Select Category</option>
            <option value="Income">Income</option>
            <option value="Expense">Expense</option>
          </select>
          <br />
          </div>
          <div className='flex justify-center'>
          <button  type='submit' className='border px-8 py-1 rounded-lg mt-4 shadow-md hover:bg-blue-500 hover:text-white '>Add</button>
          </div>
        </form>
      </div>
      </div>
      <br />
      <br />
      <br />
     
      <div className='flex flex-col justify-center items-center '>
        <h2 className='text-2xl font-bold text-center'>Transactions</h2>
        <p>Your Expenses goes here....</p>
        <table className='mx-4  mt-8 w-120  shadow-2xl rounded-2xl bg-neutral-100'>
          <tr className='underline px-4 py-1'>
            <th>Title</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Options</th>
          </tr>

          {transactions && transactions.map((item) => {
            return [
              <>
                <tr key={item._id} className='text-center rounded-md  hover:bg-neutral-200 '>
                  <td className='px-2'>{item.title}</td>
                  <td>{Math.abs(item.amount)}</td>
                  <td>{item.category}</td>
                  <td><button onClick={() => { handleDelete(item._id) }} className='border px-2 py-1 rounded-lg my-1 mx-2 shadow-md hover:text-red-500 '>Remove</button></td>
                 
                </tr>
              </>
            ]
          })}
          
          <tr className='text-center '>
             <th colSpan={4} >Total Expenses : {Math.abs(expense)} </th>
          </tr>
          <tr>
             <th colSpan={4}>Total Income : {income} </th>
          </tr>
          <tr>
            <th colSpan={4}>Total Savings : {savings} </th>
          </tr>
         
        </table>

      </div>
    </>
  )
}
