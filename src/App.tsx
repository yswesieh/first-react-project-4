import './App.css'
import Header from './components/Header'
import Footer from "./components/Footer";
import ProductList from "./containers/ProductList.tsx";
import {Route, Routes} from "react-router-dom";
import Home from "./containers/Home";
import About from "./containers/About";
import Login from "./containers/Login.tsx";
import NotFound from "./containers/NotFound.tsx";
import ProductDetails from "./containers/ProductDetails.tsx";

function App() {

  return (
    <div>
        <Header></Header>
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/login" element={<Login />} />
            <Route path="/product-list" element={<ProductList />} />
            <Route path="/product-details/:id" element={<ProductDetails />} />


            <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer></Footer>
    </div>
  )
}

export default App
