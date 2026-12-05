import {Link} from "react-router-dom";

const ProductCard = ({ product }: any) => {
    return (
        <div className="border w-[350px] h-[450px] m-5 p-5 rounded-xl" key={product.id}>
            <Link to={`/product-details/${product.id}`}>
                <img className="w-[350px] h-[250px]" src={product.avatar} alt="product" />
                <div>{product.name}</div>
                <div>{product.description}</div>
                <div>{product.price}</div>
            </Link>
        </div>
    )
}

export default ProductCard;