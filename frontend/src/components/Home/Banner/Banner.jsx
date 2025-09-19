import "./Banner.scss";
import BannerImg from "../../../assets/bidding.jpg";
import { Link } from "react-router-dom";
const Banner = () => {
    return <div className="hero-banner">
            <div className="content">
                <div className="text-content">
                    <h1>BITSNBIDS</h1>
                    <p>
                        Want to sell things and become rich.
                        BITSNBIDS is the best way to do this Just Click
                                on the button bellow
                    </p>
                    <div className="ctas">  
                    <Link to="/profile/product/create">
                        <div className="banner-cta">Sell Now</div>
                    </Link>    
                    </div>
                </div>
                
            </div>
        </div>;
};
export default Banner;
