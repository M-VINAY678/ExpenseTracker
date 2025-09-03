import { createUserWithEmailAndPassword } from "firebase/auth";
import { useContext, useState } from "react";
import { auth } from "./firebase";
import { toast } from "react-toastify";
import { Link, replace, useNavigate } from "react-router-dom";
import { userContext } from "../Providers";
import axios from "axios";
import "./formStyling.css";
export default function SignUp() {
    //remove unused variables and imports across the application
    const { uid, setUid } = useContext(userContext);
    //add better namings for state and Loading
    const [state, setState] = useState({ password: "", email: "" });
    const[loading,setLoading]=useState(false);
    const navigate = useNavigate();
    const getErrorMessage = (code) => {
        switch (code) {
            case "auth/email-already-in-use":
                return "This email is already registered. Please log in instead.";
            case "auth/invalid-email":
                return "The email address is invalid.";
            case "auth/weak-password":
                return "Password is too weak. Try adding numbers & symbols.";
            case "auth/network-request-failed":
                return "Network error. Check your internet connection.";
            default:
                return "Something went wrong. Please try again.";
        }
    };
    const handleRegister = async (e) => {
        e.preventDefault();
        //we don't need this
        if(loading)
            return;
        setLoading(true);
        try {
            const userData = await createUserWithEmailAndPassword(auth, state.email, state.password);
            //use optional chaining to avoid unexpected errors
            const id = userData.user.uid;
            setUid(id);
            //use atleast one useMutation
            await axios.post("http://localhost:5000/users", { "id": id });
            toast.success("Successfully Registered");
            navigate("/home/profile/", { replace: true });
            //What if user tries to access login/signup page after logged in
        } catch (error) {
            const friendlyMsg = getErrorMessage(error.code);
            toast.error(friendlyMsg);
        }
        finally{
            setLoading(false);
        }
    }
    return (
        <div className="form-container">
            <form className="forms" onSubmit={handleRegister}>
                <h2>SignUp</h2>
                <div>
                    <label htmlFor="email">Enter your Mail</label>
                    <input type="email"
                        id="email"
                        value={state.name}
                        name="email"
                        onChange={(event) => { setState({ ...state, email: event.target.value }) }}
                    />
                </div>
                <div>
                    <label htmlFor="password">Enter your Password</label>
                    <input type="password"
                        id="password"
                        value={state.password}
                        name="password"
                        onChange={(event) => { setState({ ...state, password: event.target.value }) }}
                    />
                </div>
                <div><button type="submit" disabled={loading}>
                     {loading ? "Please wait..." : "SUBMIT"}
                     </button></div>
                <div>
                    <span>Already have an Account?</span>
                    <Link to="/login">login here</Link>
                </div>
            </form>
        </div>
    );
}
