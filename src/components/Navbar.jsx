import { signOut } from "firebase/auth";
import { Link } from "react-router-dom";
import { auth } from "./firebase";
import { toast } from "react-toastify";
import logo from "../logo.png"
// create a seperate folder for images
import './navBarStyling.css';
export default function Navbar() {
    const logout=async()=>{
        try {
            await signOut(auth);
            toast.success("User Logged Out");
        } catch (error) {
            toast.error(error.message);
        }
    }
    return (
        <>
            <div className="navStyle">
                <nav className="nav-bar">
                <div><img src={logo} alt="Expense Tracker" /></div>
                <div><Link to="/home/">DashBoard</Link></div>
                <div><Link to="/home/addExpenses">Add Expenses</Link></div>
                <div><Link to="/home/expenses">Expenses</Link></div>
                <div><Link to="/home/profile">Profile</Link></div>
                <div><button onClick={logout}>LogOut</button></div>
            </nav>
            </div>
        </>
    );
}