import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { userContext } from "../Providers";
import { toast } from "react-toastify";
import "./formStyling.css";
export default function Profile() {
    const { uid,current,setCurrent,income,setIncome,sumExpenses,setSumExpenses } = useContext(userContext);
    //const [current, setCurrent] = useState(0);
    const [name, setName] = useState("");
    const [phno, setPhno] = useState("");
    //const [income, setIncome] = useState("");
    const [savings, setSavings] = useState("");
    const [investments, setInvestments] = useState("");
    const [loading, setLoading] = useState(false);
    //const [sumExpenses, setSumExpenses] = useState(0);
    const saveChanges = async (event) => {
        event.preventDefault();
        setLoading(true);
        try {
            const numberIncome = Number(income);
            const numberSavings = Number(savings);
            const numberInvestements = Number(investments);
            const numberSumExpenses = Number(sumExpenses);
            const numberCurrent = (numberIncome - numberSumExpenses);
            if (!name.trim()) {
                toast.error("Name is required");
                return;
            }
            if (!/^\d{10}$/.test(phno)) {
                toast.error("Phone number must be 10 digits");
                return;
            }
            if (numberIncome <= 0) {
                toast.error("Income must be greater than 0");
                return;
            }
            if (numberSavings < 0) {
                toast.error("Savings cannot be negative");
                return;
            }
            if (numberInvestements < 0) {
                toast.error("Investments cannot be negative");
                return;
            }
            if (numberSavings > numberIncome) {
                toast.error("Savings should be less than Income");
                return;
            }
            if (numberInvestements > numberIncome) {
                toast.error("Investments should be less than Income");
                return;
            }
            if ((numberSavings + numberInvestements) > numberIncome) {
                toast.error("Sum of Investments and Savings should be less than Income");
                return;
            }
            await axios.patch(`http://localhost:5000/users/${uid}`, {
                "name": name,
                "phno": phno,
                "income": numberIncome,
                "savings": numberSavings,
                "investments": numberInvestements,
                "sumExpenses": numberSumExpenses,
                "current": Number(numberCurrent)
            })
            setIncome(numberIncome);
            setSavings(numberSavings);
            setInvestments(numberInvestements);
            setSumExpenses(numberSumExpenses);
            setCurrent(numberCurrent);
            toast.success("Successful Saved Your Changes");
        } catch (error) {
            toast.error("Error occured while updating profile details.");
        }
        finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        const fetchData = async () => {
            const response = await axios.get(`http://localhost:5000/users/${uid}`);
            const userData = response.data;
            setName(userData.name || "");
            setPhno(userData.phno || "");
            setIncome(Number(userData.income) || 0);
            setSavings(Number(userData.savings) || 0);
            setInvestments(Number(userData.investments) || 0);
            setSumExpenses(Number(userData.sumExpenses) || 0)
            setCurrent(Number(userData.current) || 0)
        }
        fetchData();
    }, [uid]);
    return (
        <>
            <div className="form-container">
                <form className="forms" onSubmit={saveChanges}>
                    <h2>Profile</h2>
                    <h2>Current :{current}</h2>
                    <h2>Expenses :{sumExpenses}</h2>
                    <div>
                        <label htmlFor="name">Enter the Name</label>
                        <input type="text"
                            id="name"
                            name="name"
                            value={name}
                            required
                            onChange={(event) => { setName(event.target.value) }}
                        />
                    </div>
                    <div>
                        <label htmlFor="phno">Enter the Phone Number</label>
                        <input type="number"
                            id="phno"
                            name="phno"
                            value={phno}
                            onChange={(event) => { setPhno(event.target.value) }}
                        />
                    </div>
                    <div>
                        <label htmlFor="income">Enter the Income</label>
                        <input type="number"
                            id="income"
                            name="income"
                            value={income}
                            required
                            placeholder="$0"
                            onChange={(event) => { setIncome(Number(event.target.value)) }}
                        />
                    </div>
                    <div>
                        <label htmlFor="savings">Enter the Savings Needed</label>
                        <input type="number"
                            id="savings"
                            name="savings"
                            value={savings}
                            required
                            placeholder="$0"
                            onChange={(event) => { setSavings(Number(event.target.value)) }}
                        />
                    </div>
                    <div>
                        <label htmlFor="investments">Enter the Investments Needed</label>
                        <input type="number"
                            id="investments"
                            name="investments"
                            value={investments}
                            required
                            placeholder="$0"
                            onChange={(event) => { setInvestments(Number(event.target.value)) }}
                        />
                    </div>
                    <div><button type="submit" disabled={loading}>
                        {loading ? "Please Wait..." : "SAVE CHANGES"}
                    </button></div>
                </form>
            </div >
        </>
    );
}