import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { TbSearch } from "react-icons/tb";
import { IoChatbubbleEllipsesOutline } from "react-icons/io5";
import { RiAuctionLine } from "react-icons/ri";
import { AiOutlineHeart } from "react-icons/ai";
import { FaC, FaCircleUser } from "react-icons/fa6";
import { SiBitcoinsv } from "react-icons/si";
import { setLoggedIn } from "../../context/authSlice";
import { useDispatch } from "react-redux";
import Search from "./Search/Search";
import Cart from "../Cart/Cart";
import Profile from "../Profile/Profile"
import { Context } from "../../utils/context";
import { fetchDataFromApi } from "../Admin/utils/api";

import "./Header.scss";
const Header = () => {
    const [scrolled, setScrolled] = useState(false);
    const [showCart, setShowCart] = useState(false);
    const [showProfile, setShowProfile] = useState(false);
    const [showSearch, setShowSearch] = useState(false);
    const navigate = useNavigate();

    const handleScroll = () => {
        const offset = window.scrollY;
        if(offset>200){
            setScrolled(true);
        }else{
            setScrolled(false);
        }
    }
    useEffect(() => {   
        window.addEventListener("scroll", handleScroll)
    }, []);
    const dispatch = useDispatch();
    const [money,setMoney]=useState(0);
    const user = JSON.parse(localStorage.getItem("user"));
    useEffect(()=> {
        fetchDataFromApi(`/money?userId=${user.id}`)
                .then((res) => {setMoney(res.data)})
                .catch((err) => console.error(err))
        }, [])

    return(
        <>
            <header className={`main-header ${scrolled ? 'sticky-header':''}`}>
            <div className="header-content">
                    <div className="left" onClick={() => navigate("/")}>BITSNBIDS</div>
                    <div className="right">
                        <span className="bits-coin">
                            <SiBitcoinsv />
                            <span>{money}</span>
                        </span>
                        <span className="search" onClick={()=>setShowSearch(true)}>
                            <TbSearch />
                        </span>
                        <IoChatbubbleEllipsesOutline />
                        <span className="cart-icon" onClick={()=>setShowCart(true)}>
                            <RiAuctionLine />
                        </span>
                        <span className="user-profile" onClick={()=>setShowProfile(true)}>
                            <FaCircleUser />
                        </span>
                    </div>
                </div> 
            </header>
            {showSearch && <Search setShowSearch={setShowSearch} />}
            {showCart && <Cart setShowCart={setShowCart} />}
            {showProfile && <Profile setShowProfile={setShowProfile} />}
        </>
    );
};

export default Header;
