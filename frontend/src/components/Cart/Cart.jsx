import { MdClose } from "react-icons/md";
import { RiAuctionLine } from "react-icons/ri";

import CartItem from "./CartItem/CartItem"; 

import "./Cart.scss";
const Cart = ({setShowCart}) => {
    return (
        <div className="cart-panel">
            <div className="opac-layer"></div>
            <div className="cart-content">
                <div className="cart-header">
                    <span className="heading">Active Bids</span>
                    <span className="close-btn" onClick={() => setShowCart(false)}>
                        <MdClose />
                    </span>
                </div>
                {/* <div className="empty-cart">
                    <RiAuctionLine />
                    <span>No Active Bids</span>
                    <button className="return-cta">START BIDDING</button>
                </div>*/ }

                <>
                    <CartItem />
                </>
            </div>
        </div>  
    )
};

export default Cart;
