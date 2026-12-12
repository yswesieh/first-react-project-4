import {Navigate, useNavigate} from "react-router-dom";
import {useState, type FormEvent} from "react";
import {signInWithEmailAndPassword} from "firebase/auth";
import {auth} from "../firebase.ts";

const Login = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    if (localStorage.getItem("token")) {
        return <Navigate to="/" replace />;
    }

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");
        try {
            const response = await signInWithEmailAndPassword(auth, email, password);
            const token = await response.user.getIdToken();

            localStorage.setItem("token", token);
            localStorage.setItem("userInfo", JSON.stringify({
                user: response.user,
            }));

            navigate("/");
        } catch (err) {
            console.log("Login error", err);
            setError("Invalid email or password");
        }
    }
    return (
        <div>
            <h1 className="mb-5">Login Page</h1>
            <p className="mb-5">This is the login page</p>
            <div>
                <form onSubmit={handleSubmit}>
                    <div className="mb-5">
                        <label className="mr-3 font-bold text-lg" htmlFor="email">Email</label>
                        <input onChange={(e) => setEmail(e.target.value)} type="email" id="email" name="email" value={email} required placeholder="Email"/>
                    </div>
                    <div className="mb-5">
                        <label className="mr-3 font-bold text-lg" htmlFor="password">Password</label>
                        <input onChange={(e) => setPassword(e.target.value)} type="password" id="password" name="password" value={password} required placeholder="Password"/>
                    </div>
                    {error && <p className="mb-5 text-red-600">{error}</p>}
                    <button type="submit" className="mb-5 p-3 border rounded-lg">Login</button>
                </form>
            </div>
        </div>
    )
}

export default Login;