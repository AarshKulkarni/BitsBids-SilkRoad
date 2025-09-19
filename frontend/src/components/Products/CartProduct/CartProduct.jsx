import "./CartProduct.scss";
import { useNavigate } from "react-router-dom";
import React from "react";

const SearchProduct = ({ img, pri, name, id }) => {
    const navigate = useNavigate();
    return <div className="product-card-2"
        onClick={() => navigate("/product/" + id)}>
        <div className="thumbnail-2">
            <img src={img} alt="" />
        </div>
        <div className="prod-details-2">
            <span className="name-2">{name}</span>
            <span className="price-2">&#x20B9;{pri}</span>
        </div>
    </div>;
};

export default SearchProduct;
