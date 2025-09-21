import { signOut } from "firebase/auth";
import { Link } from "react-router-dom";
import { auth } from "./firebase";
import { toast } from "react-toastify";
import logo from "../logo.png"
import { Card, CardContent, Typography, Grid } from "@mui/material";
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
                <div onClick={logout}> LogOut </div>
                {/* <Grid container spacing={3} justifyContent="center" sx={{ mt: 10 }}>
                            <Grid item  >
                              <Card
                                sx={{
                                  backgroundColor: "#4caf50",
                                  color: "white",
                                  borderRadius: 3,
                                  boxShadow: 4,
                                }}
                              >
                                <CardContent>
                                  <Typography  gutterBottom>
                                    Balance
                                  </Typography>
                                  <Typography >₹25,000</Typography>
                                </CardContent>
                              </Card>
                            </Grid>
                
                            
                            <Grid item xs={12} sm={6} md={4}>
                              <Card
                                sx={{
                                  backgroundColor: "#f44336",
                                  color: "white",
                                  borderRadius: 3,
                                  boxShadow: 4,
                                }}
                              >
                                <CardContent>
                                  <Typography variant="h6" gutterBottom>
                                    Total Expenses
                                  </Typography>
                                  <Typography variant="h4">₹10,500</Typography>
                                </CardContent>
                              </Card>
                            </Grid>
                          </Grid> */}
            </nav>
            </div>
        </>
    );
}