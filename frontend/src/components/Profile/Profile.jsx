import { MdClose } from "react-icons/md";
import { RiAuctionLine } from "react-icons/ri";
import pic from "../../assets/profile.webp";
import {Routes, Route, useNavigate} from 'react-router-dom';
import "./Profile.scss";
import Settings from "../Settings/Settings";
import { useDispatch } from "react-redux";
import { logOut, setLoggedIn } from "../../context/authSlice";
import { useState } from "react";
import { useEffect } from "react";
import { fetchDataFromApi } from "../Admin/utils/api";
const Profile = ({setShowProfile}) => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [money,setMoney]=useState(0);
    const user = JSON.parse(localStorage.getItem("user"));
    useEffect(()=> {
        fetchDataFromApi(`/money?userId=${user.id}`)
                .then((res) => {setMoney(res.data)})
                .catch((err) => console.error(err))
        }, [])
    const navigateToSettings = () => {
        setShowProfile(false);
        navigate('/profile');
      };
    const logout = () => {
        localStorage.removeItem("user");
        dispatch(logOut);
        navigate('/login');
    }
    return (
        <div className="profile-panel">
            <div className="opac-layer"></div>
            <div className="profile-content">
                <div className="profile-header">
                    <span className="heading">Account</span>
                    <span className="close-btn" onClick={() => setShowProfile(false)}>
                        <MdClose />
                    </span>
                </div>
                <div className="empty-profile">
                    <div className="img">   
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1QxDgndwf2WT8gGuLWwQSIdFz2_ZzXqRoVd1ut8ZoIZrVblPP9thY9diqFTVi8xqhSoc&usqp=CAU" alt="" />
                    </div>
                    <span className="name">Name:<span>AnonPanda</span></span>
                    <span className="bits-coin">Balance:<span>&#x20B9;{money}</span></span>
                    <div className="buttons">
                        <button className="return-cta" onClick={navigateToSettings}>Settings</button>
                        <button className="return-cta" onClick={logout}> Sign Out</button>
                    </div>
                </div>
            </div>
        </div>  
    )
};

export default Profile;