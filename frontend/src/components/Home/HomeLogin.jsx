import react from "react";
import { useNavigate } from "react-router-dom";


const HomeLogin = () =>{

    const navigate = useNavigate();
    const hemlo = () =>{
        const user = localStorage.getItem("user");
        if(user){
            navigate("/home");
        }
        else{
            navigate("/signup");
        }
    }
    return(
        hemlo()
    )
}
export default HomeLogin;