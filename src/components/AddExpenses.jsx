import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { userContext } from "../Providers";
import { toast } from "react-toastify";

export default function AddExpenses() {
    const { uid, current, setCurrent, sumExpenses, setSumExpenses, income } = useContext(userContext);
    const [expenseAmount, setExpenseAmount] = useState("");
    const [category, setCategory] = useState("");
    const [note, setNote] = useState("");
    const [title, setTitle] = useState("");
    const [customCategory, setCustomCategory] = useState("");
    useEffect(() => {
        if (!uid)
            return;
        const updatingCurrentAndSumExpenses = async () => {
            await axios.patch(`http://localhost:5000/users/${uid}`, {
                "sumExpenses": Number(sumExpenses),
                "current": Number(current)
            })
        }
        updatingCurrentAndSumExpenses();
    }, [sumExpenses, current]);
    const addExpenses = async (event) => {
        event.preventDefault();
        const now = new Date();
        const date = now.toLocaleDateString();
        const time = now.toLocaleTimeString();
        if (Number(expenseAmount) > Number(current)) {
            toast.error("Expense is Greater than Current Amount!!");
        }
        else {
            //const numberSumExpenses = Number(expenseAmount) + sumExpenses;
            setSumExpenses(prevSum => {
                const updatedSum = prevSum + Number(expenseAmount);
                setCurrent(income - updatedSum);
                return updatedSum;
            });
            // const numberCurrent = income - numberSumExpenses;
            // setCurrent(numberCurrent);
            const expenseData = {
                "uid": uid,
                "amount": Number(expenseAmount),
                "category": category,
                "date": date,
                "time": time,
                "title": title,
                "note": note
            }
            if (category === "other") {
                expenseData.customCategory = customCategory;
            }
            await axios.post("http://localhost:5000/expenses",
                expenseData
            );


            toast.success("Expense Added");
            setExpenseAmount("");
            setCategory("");
            setCustomCategory("");
            setTitle("");
            setNote("");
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
                    <div><button type="submit">ADD EXPENSE</button></div>
                </form>
            </div >
        </>
    );
}