import {Link} from "react-router-dom";

const Header = () => {

    return (
        <div className="h-25 bg-blue-100 flex justify-between items-center">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/product-list">Product List</Link>
            <Link to="/login">Login</Link>
        </div>
    )
}

export default Header;