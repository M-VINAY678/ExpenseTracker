import { signInWithEmailAndPassword } from "firebase/auth";
import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "./firebase";
import { toast } from "react-toastify";
import { userContext } from "../Providers";
import "./formStyling.css";
export default function Login() {
    const { setUid } = useContext(userContext);
    const [error,setError]=useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const [mail, setMail] = useState("");
    const [password, setPassword] = useState("");
    //handleLogin
    const login = async (event) => {
        event.preventDefault();
        setLoading(true);
        try {
            const userData = await signInWithEmailAndPassword(auth, mail, password);
            setUid(userData.user.uid);
            //remove debug logs
            //console.log(userData.user.uid +"  "+userData.user.email);;
            toast.success("Logged In");
            navigate("/home/", { replace: true });
        }
        catch (err) {
            //do we need this?remove if not
            toast(err.msg);
            switch (err.code) {
                case "auth/invalid-credential":
                    setError("Incorrect email or password. If you don't have an account, please sign up.");
                    break;
                case "auth/too-many-requests":
                    setError("Too many failed attempts. Try again later");
                    break;
                case "auth/network-request-failed":
                    setError("Network error. Please check your connection");
                    break;
                default:
                    setError("Something went wrong. Please try again");
                    //setError(err.msg);
            }
        }
        finally {
            setLoading(false);
        }
    }
    return (
        <>
            <div className="form-container">
                <form className="forms" onSubmit={login}>
                    <h2>Login</h2>
                    <div>
                        <label htmlFor="mail">Enter the Email</label>
                        <input type="email"
                            id="mail"
                            name="mail"
                            value={mail}
                            onChange={(event) => { setMail(event.target.value) }}
                        />
                    </div>
                    <div>
                        <label htmlFor="password">Enter the Password</label>
                        <input type="password"
                            id="password"
                            name="password"
                            value={password}
                            onChange={(event) => { setPassword(event.target.value) }}
                        />
                    </div>
                    <div className="error">{error?error:("")}</div>
                    <div><button type="submit" disabled={loading}>
                        {loading ? "Loggin In" : "SUBMIT"}
                    </button></div>
                    <div>
                        <span>Don't have an Account?</span>
                        <Link to="/register">SignUp here</Link>
                    </div>
                </form>
            </div >
        </>
    );
}