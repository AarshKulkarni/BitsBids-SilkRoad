import "./Products.scss";
import Product from "./Product/Product";

const Products = ({ products, innerPage }) => {
    return <div className="products-container">
        {!innerPage && <div className="sec-heading">Latest Bids</div>}
        <div className="products">
            {products?.data?.map((item) => (
                <Product key={item.productId} img={item.image} ok={item.isBidable}
                IPri={item.updatedPrice} name={item.productName} id={item.productId} />
            ))}
        </div>
    </div>;
};

export default Products;
