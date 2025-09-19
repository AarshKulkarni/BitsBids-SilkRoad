import React from  "react";
import "./Footer.scss";
import { FaLocationArrow, FaMobileAlt, FaEnvelope } from "react-icons/fa";
import Payment from "../../assets/payments.png";
import { FaInstagram } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";
import { FaFacebookF } from "react-icons/fa";
import { BsGithub } from "react-icons/bs";


const Footer = () => {
    return <footer className="footer"> 
        <div className="footer-content">
            <div className="col">
                <div className="title">Found a Bug?</div>
                <div className="text"> Send it to us on any of the following:</div>
                    <ul>
                        <li><FaInstagram /></li>
                        <li><BsTwitterX /></li>
                        <li><FaFacebookF /></li>
                        <li><BsGithub /></li>
                    </ul>
                
                <div className="bottom-bar">
                    <div className="text-field">@SASTI NASHEDI GANG</div>
                    <img src={Payment} />
                </div>
            </div>
        </div>
    </footer>;
};

export default Footer;
