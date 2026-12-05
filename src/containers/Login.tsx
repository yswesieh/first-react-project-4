import {useNavigate} from "react-router-dom";

const Login = () => {
    const navigate = useNavigate();

    const handleClick = () => {
        console.log("Login click");
        // fetch ......
        navigate("/");
    }
    return (
        <div>
            <h1 className="mb-5">Login Page</h1>
            <p className="mb-5">This is the login page</p>
            <div>
                <form>
                    <div className="mb-5">
                        <label className="mr-3 font-bold text-lg" htmlFor="email">Email</label>
                        <input type="email" id="name" name="email" placeholder="Email"/>
                    </div>
                    <div className="mb-5">
                        <label className="mr-3 font-bold text-lg" htmlFor="password">Password</label>
                        <input type="password" id="password" name="password" placeholder="Password"/>
                    </div>
                    <button onClick={handleClick} className="mb-5 p-3 border rounded-lg">Login</button>
                </form>
            </div>
        </div>
    )
}

export default Login;