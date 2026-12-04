import './App.css'
import Header from './components/Header'
import Footer from "./components/Footer";
import ProductList from "./containers/ProductList.tsx";

function App() {

  return (
    <div>
        <Header></Header>
        <ProductList></ProductList>
        <Footer></Footer>
    </div>
  )
}

export default App
