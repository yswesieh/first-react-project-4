import {Link, useNavigate} from "react-router-dom";

const Header = () => {
    const navigate = useNavigate();

    const logout = () => {
        localStorage.clear();
        navigate("/login");
    }

    return (
        <div className="h-25 bg-blue-100 flex justify-between items-center">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/product-list">Product List</Link>
            <Link to="/login">Login</Link> 2
            <button onClick={logout}>Logout</button>/
        </div>
    )
}

export default Header;