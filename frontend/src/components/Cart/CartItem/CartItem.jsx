import "./CartItem.scss";
import { MdClose } from "react-icons/md";
import prod from "../../../assets/products/headphone-prod-3.webp";
import prod2 from "../../../assets/products/earbuds-prod-1.webp";
import { useEffect, useState } from "react";
import { fetchDataFromApi } from "../../../utils/api";
import { useNavigate } from "react-router-dom";

const CartItem = () => {
    const navigate = useNavigate();
    const [prod, setProd] = useState("");
    const auser = localStorage.getItem("user");
    const auserinfo = JSON.parse(auser);

    useEffect(() => {
        fetchDataFromApi(`/products/listAll`)
            .then((res) => { setProd(res) })
            .catch((err) => console.error(err))
    }, [])


    return <div className="cart-products-3">
        <div className="cart-product-3">
            {prod?.data?.filter(item => item.previousBids.at(-1)?.bidderId == auserinfo.id).map((item) => (
                <div className="prods-3">
                    <div className="main-3">
                        <span className="img-container-3">
                            <img src={item.image} alt="" />
                        </span>
                        <div className="prod-details-3">
                            <span className="name-3">{item.productName}</span>
                            <div className="text-3">
                                <span>Current Bid &#x20B9;{item.updatedPrice}</span>
                            </div>
                            <button onClick={() => navigate("/product/" + item.productId)}>
                                VIEW
                            </button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </div>;
};

export default CartItem;
