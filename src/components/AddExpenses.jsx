import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { userContext } from "../Providers";
import { toast } from "react-toastify";
import "./formStyling.css";
export default function AddExpenses() {
    const { uid, current, setCurrent, sumExpenses, setSumExpenses, income } = useContext(userContext);
    const [expenseAmount, setExpenseAmount] = useState("");
    const [category, setCategory] = useState("");
    const [note, setNote] = useState("");
    const [title, setTitle] = useState("");
    const [customCategory, setCustomCategory] = useState("");
    const [loading, setLoading] = useState(false);
    // useEffect(() => {
    //     if (!uid)
    //         return;
    //     const updatingCurrentAndSumExpenses = async () => {
    //         await axios.patch(`http://localhost:5000/users/${uid}`, {
    //             "sumExpenses": Number(sumExpenses),
    //             "current": Number(current)
    //         })
    //     }
    //     updatingCurrentAndSumExpenses();
    // }, [sumExpenses, current]);
    
    
    const addExpenses = async (event) => {
    event.preventDefault();
    if (loading) return;
    setLoading(true);
    
    try {
        if (Number(expenseAmount) > Number(current)) {
            toast.error("Expense is Greater than Current Amount!!");
            return;
        }
        const newSumExpenses = sumExpenses + Number(expenseAmount);
        const newCurrent = current - Number(expenseAmount);
        
        const now = new Date();
        const expenseData = {
            "uid": uid,
            "amount": Number(expenseAmount),
            "category": category === "other" ? customCategory : category,
            "date": now.toLocaleDateString(),
            "time": now.toLocaleTimeString(),
            "title": title,
            "note": note
        };
        //in our use case I feel having expenses under users is easier
        await axios.post("http://localhost:5000/expenses", expenseData);
        await axios.patch(`http://localhost:5000/users/${uid}`, {
            sumExpenses: newSumExpenses,
            current: newCurrent
            //better naming here
        });
        setSumExpenses(newSumExpenses);
        setCurrent(newCurrent);
        
        toast.success("Expense Added");
        // Do we need to reset them?
        setExpenseAmount("");
        setCategory("");
        setCustomCategory("");
        setTitle("");
        setNote("");
        
    } catch (error) {
        console.error("Error adding expense:", error);
        toast.error("Failed to add expense");
    } finally {
        setLoading(false);
    }
};
    return (
        <>
            <div className="form-container">
                <form className="forms" onSubmit={addExpenses}>
                    <h2>ADD EXPENSES</h2>
                    <h2>Current : {current}</h2>
                    <h2>Total Sum Of Expenses : {sumExpenses}</h2>

                    <div>
                        <label htmlFor="category">Enter the Category</label>
                        <select
                            id="category"
                            value={category}
                            onChange={(event) => { setCategory(event.target.value) }}>
                            {/* store in a data structure and iterate over them to display to reduce redundance */}
                            <option value="">Choose the Category</option>
                            <option value="investment">Investment</option>
                            <option value="travelling">Travelling</option>
                            <option value="food">Food</option>
                            <option value="grocery">Grocery</option>
                            <option value="shopping">Shopping</option>
                            <option value="emi">Emi</option>
                            <option value="entertainment">Entertainment</option>
                            <option value="vacation">Vacation</option>
                            <option value="other">Other</option>
                        </select>
                        {
                            (category === "other") && (<div><input type="text"
                                id="customCategory"
                                value={customCategory}
                                placeholder="Enter your Category"
                                onChange={(event) => { setCustomCategory(event.target.value) }} /></div>)
                        }
                        <div>
                            <label htmlFor="expenseAmount">Enter the Amount</label>
                            <input type="number"
                                id="expenseAmount"
                                name="expenseAmount"
                                value={expenseAmount}
                                required
                                onChange={(event) => { setExpenseAmount(Number(event.target.value)) }}
                            />
                        </div>
                        <div>
                            <label htmlFor="title">Enter the Title</label>
                            <input type="text"
                                id="title"
                                name="title"
                                value={title}
                                onChange={(event) => { setTitle(event.target.value) }}
                            />
                        </div>
                        <div>
                            <label htmlFor="note">Enter the Description</label>
                            <input type="text"
                                id="note"
                                name="note"
                                value={note}
                                onChange={(event) => { setNote(event.target.value) }}
                            />
                        </div>
                    </div>
                    <div><button type="submit" disabled={loading}>ADD EXPENSE</button></div>
                </form>
            </div >
        </>
    );
}