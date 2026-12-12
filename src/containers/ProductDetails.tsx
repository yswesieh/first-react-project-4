import {useParams} from "react-router-dom";
import {useEffect, useState} from "react";

const ProductDetails = () => {
    const { id } = useParams();
    const [ product, setProduct ] = useState<any>({});
    const [ filter, setFilter ] = useState<any>({});

    const fetchData = async () => {
        const response = await fetch(`https://6b0e642d9c7de9cee40628d1.mockapi.io/api/v1/products/${id}`);
        const data = await response.json();
        setProduct(data);
    }

    useEffect(() => {
        console.log("Component Did Mount");
        fetchData();

    }, [])

    useEffect(() => {
        console.log("Component Did Update"); //
    })

    useEffect(() => {
        console.log("Component Did Update when filter changes"); //
    }, [filter]);

    return (
        <div>
            <h1>Product Details {id}</h1>
            <div>
                <img className="w-[350px] h-[250px]" src={product.avatar} alt="product" />
                <div>{product.name}</div>
                <div>{product.description}</div>
                <div>{product.price}</div>
            </div>
        </div>
    )
}
export default ProductDetails;