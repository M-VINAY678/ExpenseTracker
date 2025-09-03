import axios from "axios";
import { createContext, useEffect, useState } from "react";

export const userContext = createContext();
export default function Providers({ children }) {
    const [uid, setUid] = useState("");
    //const [email,setEmail] =useState("");
    const [current, setCurrent] = useState(0);
    const [income, setIncome] = useState(0);
    const [sumExpenses, setSumExpenses] = useState(0);
    const [investments,setInvestments]=useState(0);
    const[savings,setSavings]=useState(0);
    useEffect(() => {
        const fetchUser = async () => {
            if (!uid) return;
            try {
                const res = await axios.get(`http://localhost:5000/users/${uid}`);
                setCurrent(Number(res.data.current) || 0);
                setIncome(Number(res.data.income) || 0);
                setSumExpenses(Number(res.data.sumExpenses) || 0);
                setInvestments(Number(res.data.investments) || 0);
                setSavings(Number(res.data.savings)||0);
            } catch (err) {
                console.error("Failed to fetch user", err);
            }
        };
        fetchUser();
    }, [uid]);
    return (
        <userContext.Provider value={{ uid, setUid, current, setCurrent, sumExpenses, setSumExpenses, income, setIncome,savings,setSavings,investments,setInvestments }}>
            {children}
        </userContext.Provider>
    );
}