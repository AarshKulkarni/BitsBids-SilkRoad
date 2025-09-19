import "./Home.scss";
import { useEffect, useContext } from "react";
import Banner from "./Banner/Banner";
import Category from "./Category/Category";
import Products from "../Products/Products";
import { fetchDataFromApi } from "../../utils/api";
import { Context } from "../../utils/context";
import Header from "../Header/Header"
import { useSelector, useDispatch } from "react-redux";
import { logOut, setLoggedIn } from "../../context/authSlice";
import { useNavigate } from "react-router-dom";
import Signup from "../login/signup";

const Home = () => {
    const navigate = useNavigate();
    const { products, setProducts, categories, setCategories } = useContext(Context);
    useEffect(() => {
        getProducts();
        getCategories();
    }, []);

    const getProducts = () => {
        fetchDataFromApi("/products/listAll").then(res => {
            console.log(res)
            setProducts(res)
        });
    };

    const getCategories = () => {
        fetchDataFromApi("/products/listAll").then(res => {
            console.log(res)
            setCategories(res)
        });
    };
    // Login verification here
    const dispatch = useDispatch();
    const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
    useEffect(() => {
        const user = JSON.parse(localStorage.getItem("user"));
        if (!user) {
            dispatch(logOut());
            console.log("Should not be logged in");
        } else {
            dispatch(setLoggedIn());
        }
    })

    return (isLoggedIn) ? <div>
        <Header />
        <div className="back">
            <Banner />
        </div>
        <div className="main-content">
            <div className="layout">
                <Products products={products} />
            </div>
        </div>
    </div> : <Signup/>;
};

export default Home;
