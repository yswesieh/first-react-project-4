const Login = () => {
    return (
        <div>
            <h1>Login Page</h1>
            <p>This is the login page</p>
            <div>
                <form method="post">
                    <div>
                        <label htmlFor="email">Email</label>
                        <input type="email" id="name" name="email" placeholder="Email"/>
                    </div>
                    <div>
                        <label htmlFor="password">Password</label>
                        <input type="password" id="password" name="password" placeholder="Password"/>
                    </div>
                    <button>Login</button>
                </form>
            </div>
        </div>
    )
}

export default Login;