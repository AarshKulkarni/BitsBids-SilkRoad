import React, { useState, useEffect, useContext } from "react";
import { MdClose } from "react-icons/md";
import "./Search.scss";
import useFetch from "../../../hooks/useFetch";
import { useNavigate } from "react-router-dom";
import { fetchDataFromApi } from "../../../utils/api";
import SearchProduct from "../../Products/SearchProduct/SearchProduct";
import { Context } from "../../../utils/context";




const Search = ({ setShowSearch }) => {
    const [query, setQuery] = useState("");
    const navigate = useNavigate();
    const {products, setProducts} = useContext(Context);

    const onChange = (e) => {
        setQuery(e.target.value);
    };

    let { data } = useState("");

    if (!query.length) {
        data = null;
    }

    
    return (
        <div className="search-modal">
            <div className="form-field">
                <input
                    autoFocus
                    type="text"
                    placeholder="Search for products"
                    value={query}
                    onChange={onChange}
                />
                <MdClose
                    className="close-btn"
                    onClick={() => setShowSearch(false)}
                />
            </div>
            <div className="search-result-content">
                <div className="search-results">
                {products.data?.filter(item=>item.productName.toLowerCase().startsWith(query)).map((item) => (
                        <div class="card" onClick={() => setShowSearch(false)}>
                            <SearchProduct key={item.productId} img={item.image}
                            IPri={item.updatedPrice} name={item.productName} id={item.productId} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Search;