import "./Product.scss";
import prod from "../../../assets/products/earbuds-prod-1.webp";
import { useNavigate } from "react-router-dom";
import React from "react";
import { useState } from "react";

const Product = ({ img, IPri, name, id, ok }) => {

   
    const navigate = useNavigate();
    return <div className="product-card"
        onClick={() => navigate("/product/" + id)}>
        <div className="thumbnail">
            <img src={img} alt="" />
        </div>
        <div className="prod-details">
            <span className="name">{name}</span>
            <span className="price">&#x20B9;{IPri}</span>
        </div>
       <div className="bidover">
        {ok? (<span></span>):(<span>Bid is over</span>)}
        
        </div> 
    </div>;
};

export default Product;
