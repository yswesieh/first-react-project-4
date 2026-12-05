import {useEffect, useState} from "react";
import ProductCard from "../components/ProductCard.tsx";

const ProductList = () => {
    const [ products, setProducts ] = useState([]);

    const fetchData = async () => {
        const response = await fetch("https://6b0e642d9c7de9cee40628d1.mockapi.io/api/v1/products");
        const data = await response.json();
        setProducts(data);
    }

    useEffect(() => {
        fetchData();
    }, [])

    return (
        <div>
            <h1 className="mb-3">Product List</h1>
            <div className="flex flex-wrap justify-center items-center">
                {products.map((product: any) => (
                    <ProductCard product={product} key={product.id}></ProductCard>
                ))}
            </div>
        </div>
    )
}

export default ProductList;