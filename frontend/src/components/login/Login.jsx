import { useState } from 'react'
import { useDispatch } from 'react-redux';
import { setLoggedIn } from '../../context/authSlice';
import { useNavigate, Link } from "react-router-dom";
import "./Login.css"
export default function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [errMsg, setErrMsg] = useState("");

  const navigate = useNavigate();
  const dispatch = useDispatch();

  let emailRegex = /^[a-zA-Z0-9._%+-]+@hyderabad\.bits-pilani\.ac\.in$/;
  let passwordRegex = /^(?=.*\d)(?=.*[!@#$%^&*])(?=.*[a-z])(?=.*[A-Z]).{8,}$/;


  const userLogin = (e) => {
    e.preventDefault()
    if (!email.match(emailRegex)) {
      setErrMsg("Enter a valid email");
    }
    else if (!password.match(passwordRegex)) {
      setErrMsg("Not a valid Password");
    } else {
      setErrMsg("");
      setLoggingIn(true)

      //Fetch Request for login goes here
      fetch("http://localhost:8080/login",
        {
          method: "POST",
          body: JSON.stringify(
            {
              email: email,
              password: password
            }
          ),
          headers: {
            'Content-Type': 'application/json',
          },
        })
        .then(rawResponse => rawResponse.json())
        .then(resp => {
          console.log(resp)
          if (resp.status == 400) {
            setErrMsg("Invalid User");
          } else {

            if (resp.data.email == email) {
              
              dispatch(setLoggedIn());
              
              setLoggingIn(false);
              console.log("hello");
             
              localStorage.setItem("user", JSON.stringify(resp.data));
              navigate("/");
            }
          }
        })
        
    }
  }
  const navigatetoSignup =() =>{
    navigate("/signup");
  }


  return (
    <>
      
      <div className="flex min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8 ">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm pt-10">
          <div className="text-3xl text-center ">BITSNBIDS</div>
          <h2 className="mt-10 text-center text-2xl font-bold leading-9 tracking-tight text-gray-900">
            Log in to your account
          </h2>
        </div>

        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
          <form className="space-y-6" action="#" >
            <div>
              <label htmlFor="email" className="block text-sm font-medium leading-6 text-gray-900">
                Email address
              </label>
              <div className="mt-2">
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-gray-950 sm:text-sm sm:leading-6"
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="block text-sm font-medium leading-6 text-gray-900">
                  Password
                </label>
                <div className="text-sm">
                  
                </div>
              </div>
              <div className="mt-2">
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-gray-950 sm:text-sm sm:leading-6"
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>
            
            <div>
              <button
                type="submit"
                class="button-57"
                onClick={userLogin}
              >
                <span class="text">Log in</span><span>Click me</span>
              </button>
            </div>
            <div>
              <button
                type="submit"
                class="button-57"
                onClick={navigatetoSignup}
              >
                <span class="text">Not a user? SIGN UP</span><span>Click me</span>
              </button>
            </div>
            {errMsg && <p className="text-red-500 text-s italic">{errMsg}</p>}
            <div>
              
            </div>
          </form>
          
          
        </div>
      </div>
    </>
  )
}
