import {useEffect, useState} from "react";
import ProductCard from "../components/ProductCard.tsx";

const ProductList = () => {
    const [ products, setProducts ] = useState([]);
    const [ loading, setLoading ] = useState(false);

    const fetchData = async () => {
        setLoading(true);
        const response = await fetch("https://6b0e642d9c7de9cee40628d1.mockapi.io/api/v1/products");
        const data = await response.json();
        setProducts(data);
        setLoading(false);
    }

    useEffect(() => {
        console.log("Component Did Mount");
        fetchData();

        return () => {
            // cleanup
            console.log("Component Will UnMount");
        }
    }, [])

    return (
        <div>
            {loading ?
                <h1>Loading...</h1>
                :

                <div>

                    <h1 className="mb-3">Product List</h1>
                    <div className="flex flex-wrap justify-center items-center">
                        {products.map((product: any) => (
                            <ProductCard product={product} key={product.id}></ProductCard>
                        ))}
                    </div>
                </div>

            }



        </div>
    )
}

export default ProductList;