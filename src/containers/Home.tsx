import Counter from "../components/Counter";
import {Navigate} from "react-router-dom";

const Home = () => {
    if (!localStorage.getItem("token")) {
        return <Navigate to="/login" replace />;
    }

    return (
        <div className="my-4">
            <h1>Home Page</h1>
            <Counter></Counter>
        </div>
    )
}
export default Home;