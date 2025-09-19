import { useContext, useEffect, useRef, useState } from "react";
import { Context } from "../../utils/context";
import { Link, useParams } from "react-router-dom";
import { RiAuctionLine } from "react-icons/ri";
import { fetchDataFromApi } from "../../utils/api";
import "./SingleProduct.scss";
import { InputNumber } from 'primereact/inputnumber';
import Signup from "../login/signup";
import { logOut, setIsApproved, setLoggedIn } from "../../context/authSlice";
import { useSelector, useDispatch } from "react-redux";
import Header from "../Header/Header";
const SingleProduct = () => {
    
    const [bidPrice, setBidPrice] = useState();
    const { products, setProducts } = useContext(Context);

    const { id } = useParams();
    const { handleAddToCart } = useContext(Context);
    const [prod, setProd] = useState("");

    
    useEffect(()=> {
        fetchDataFromApi(`/products/listbyId?productId=${id}`)
                .then((res) => {setProd(res)})
                .catch((err) => console.error(err))
                {/*if(!res.data?.isBidable){
                    setError("BID IS OVER");
                }*/}
        }, [])

    const Bid = (e) => {
        window.location.reload(true);
        const user = JSON.parse(localStorage.getItem("user"));
        if(!prod.data?.isBidable){
            setError("BID IS OVER");
        }
        else if (value <= prod.data?.updatedPrice) {
            setError("New bid must be greater than current bid");
        }
        else {
            fetch("http://localhost:8080/bids/create",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        bidderId: user.id,
                        productId: id,
                        bidAmount: value
                    }),
                    redirect: "follow",
                })
                .then((response) => response.json())
                .then(
                    (resp) => {
                        console.log(resp);
                        setError("Bid placed succesfully");
                    }
                )
        }
    }
    const [value, setValue] = useState();
    const [error, setError] = useState("");
    const price = useRef();
    const handleSubmit = (e) => {
        if (price.current.props.value <= prod.data?.updatedPrice) {
        }
        else
            console.log(price.current.props.value)
    }

    // Login fucntionality
  const dispatch = useDispatch();
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  useEffect(() => {
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user) {
          dispatch(logOut);
          console.log("Should not be logged in");
      } else {
          dispatch(setLoggedIn());
      }
  })

    return (
        isLoggedIn ?
        <div><Header />
        <div className="single-product-main-content">
            
            <div className="layout">
                <div className="single-product-page">
                    <div className="left">
                        <img src={prod.data?.image} alt="" />
                    </div>
                    <div className="right">
                        <span className="name">{prod.data?.productName}</span>
                        <span className="price">Current Bid: &#8377;{prod.data?.updatedPrice}</span>
                        <span className="desc">{prod.data?.description}</span>

                        <div className="bid-buttons">
                            <div className="bid-amount">
                                <form onSubmit={handleSubmit}>
                                    <label>YOUR BID:</label>
                                    <span className="rupee">&#x20B9;</span>
                                    <InputNumber placeholder={prod.data?.updatedPrice} onValueChange={(e) => setValue(e.value)} value={value} ref={price} />
                                    {/*<input onKeyPress={(event) => {
                                        if (!/[0-9]/.test(event.key)) {
                                        event.preventDefault();
                                        }
                                    }}       
                                    className="input-box" type="text" required value={value} 
                                    onChange={(e) => setValue(e.target.value)}/>*/}
                                </form>
                                {error && <p className="text-red-500 text-lg italic">{error}</p>}
                                <div className="bidbutton">
                                    <button
                                        className="bid-now-button"
                                        
                                      
                                        onClick={Bid}
                                    //handleAddToCart(prod, quantity);
                                    //setQuantity(1);

                                    >{console.log(prod.data?.isBidable)}
                                        <RiAuctionLine size={20} />
                                        BID NOW
                                    </button>
                                </div>
                            </div>

                        </div>

                        <span className="divider" />
                        <div className="info-item">
                            <span className="text-bold">
                                Category:{" "}
                                <span>
                                    {prod?.data?.productType}
                                </span>
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div> 
        </div>: <Link to="/signup"><Signup/></Link>
    );
};

export default SingleProduct;