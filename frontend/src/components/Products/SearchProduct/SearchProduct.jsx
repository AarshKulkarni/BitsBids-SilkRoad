import "./SearchProduct.scss";
import { useNavigate } from "react-router-dom";
import React from "react";

const SearchProduct = ({ img, IPri, name, id, desc }) => {
    const navigate = useNavigate();
    return <div className="product-card-1"
        onClick={() => navigate("/product/" + id)}>
        <div className="thumbnail-1">
            <img src={img} alt="" />
        </div>
        <div className="prod-details-1">
            <span className="name-1">{name}</span>
            <span className="desc-1">{desc}</span>
            <span className="price-1">&#x20B9;{IPri}</span>
        </div>
    </div>;
};

export default SearchProduct;
