import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Home from "./components/Home/Home";
import Category from "./components/Category/Category";
import ProductPage from "./components/SingleProduct/ProductPage";
import AppContext from "./utils/context";
import Settings from "./components/Settings/Settings";
import axios from "axios";
import AdminPannel from "./components/Admin/AdminPannel";
import Login from "./components/login/Login";
import Signup from "./components/login/signup";
import Chat from "./Chat/Chat";

function App() {
    return (
        <BrowserRouter>
            <AppContext>
                <Routes>
                    <Route>
                        <Route path="/" element={<Home />} />
                        <Route path="/category/:id" element={<Category />} />
                        <Route path="/product/:id" element={<ProductPage />} />
                        <Route path="/profile/*" element={<AdminPannel />} />
                        <Route path="/signup" element={<Signup />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/chat" element={<Chat />} />
                    </Route>
                </Routes>

            </AppContext>
        </BrowserRouter>
    );
}

export default App;
