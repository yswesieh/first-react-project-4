const ProductCard = ({ product }: any) => {
    return (
        <div className="border w-[350px] h-[450px] m-5 p-5 rounded-xl" key={product.id}>
            <img src={product.avatar} alt="product" />
            <div>{product.name}</div>
            <div>{product.description}</div>
            <div>{product.price}</div>
        </div>
    )
}

export default ProductCard;