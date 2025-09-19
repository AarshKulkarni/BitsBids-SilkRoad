import { useState } from "react"
import { useNavigate } from 'react-router-dom';
import "./signup.css"
export default function Signup() {

  const [name, setName] = useState("");
  const [hostel, setHostel] = useState("");
  const [phno, setPhno] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loggingIn, setLoggingIn] = useState(false);

  const [errMsg, setErrMsg] = useState("");
  const navigate = useNavigate();

  let phnoRegex = /^\d{10}$/;
  let emailRegex = /^[a-zA-Z0-9._%+-]+@hyderabad\.bits-pilani\.ac\.in$/;
  let passwordRegex = /^(?=.*\d)(?=.*[!@#$%^&*])(?=.*[a-z])(?=.*[A-Z]).{8,}$/;

  const userRegister = (e) => {
    e.preventDefault()
    if (!name.length > 2) {
      setErrMsg("Enter a valid name");
    }
    else if (!email.match(emailRegex)) {
      setErrMsg("No entry for non BITSIANS");
    }
    else if (!password.match(passwordRegex)) {
      setErrMsg("enter stronger password");
    }
    else if (!phno.match(phnoRegex)) {
      setErrMsg("enter valid phone number");
    }
    else if (!(hostel.match("vishwakarma"))) {
      setErrMsg("only vishwakarma allowed");
    }
    else {
      setErrMsg("");
      setLoggingIn(true);
      //Fetch Request for register goes here
      fetch("http://localhost:8080/register",
        {
          method: "POST",
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(
            {
              name: name,
              email: email,
              password: password,
              phoneNumber: phno,
              hostelName: "vishwakarma"
            }
          ),
          redirect: 'follow'
        })
        .then(rawResponse => rawResponse.json())
        .then(resp => {
          console.log(resp);
          if (resp.status == 201) {
            localStorage.setItem("user", JSON.stringify(resp.data));
            console.log(localStorage.getItem("user"));
            navigate("/");
          }
          else {
            setErrMsg("User ALready exists")
          }
        });

      // Registering ends here
    }
  }
  const diresctToLogin = () =>{
    navigate("/login");
  }

  return (
      <body class="main">
        <div className="flex  flex-1 flex-col justify-center px-6 py-20 lg:px-8">
          <div className="sm:mx-auto sm:w-full sm:max-w-sm">
            <div className="mx-auto w-auto h-auto text-center text-5xl pt-50px text-gray-100">BITSNBIDS</div>
            <h2 className="mt-10 text-center text-2xl font-bold leading-9 tracking-tight text-gray-100">
              Sign up to BITSNBIDS
            </h2>
          </div>

          <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
            <form className="space-y-6" >
              <div>
                <label htmlFor="name" className="block text-sm font-medium leading-6 text-gray-100">
                  Name
                </label>
                <div className="mt-2">
                  <input
                    id="name"
                    name="name"

                    autoComplete="name"
                    required
                    className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="name" className="block text-sm font-medium leading-6 text-gray-100">
                  Hostel
                </label>
                <div className="mt-2">
                  <input
                    id="hostel"
                    name="hostel"

                    autoComplete="hostel"
                    required
                    className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                    onChange={(e) => setHostel(e.target.value)}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="name" className="block text-sm font-medium leading-6 text-gray-100">
                  Phone number
                </label>
                <div className="mt-2">
                  <input
                    id="phno"
                    name="phno"

                    autoComplete="phno"
                    required
                    className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                    onChange={(e) => setPhno(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium leading-6 text-gray-100">
                  Email address
                </label>
                <div className="mt-2">
                  <input
                    id="email"
                    name="email"

                    autoComplete="email"
                    required
                    className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label htmlFor="password" className="block text-sm font-medium leading-6 text-gray-100">
                    Password
                  </label>
                </div>
                <div className="mt-2">
                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    required
                    className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                {errMsg && <p className="text-red-500 text-xs italic">{errMsg}</p>}
              </div>

              <div>

                <button
                  type="submit"
                  className="flex w-full justify-center rounded-md bg-violet-700 px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                  onClick={userRegister}
                >
                  Sign in
                </button>
                <button
                  type="submit"
                  className="flex w-full justify-center rounded-md bg-violet-700 mt-3 px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                  onClick={diresctToLogin}
                >
                  Already a user? Login
                </button>
              </div>
            </form>
          </div>
        </div>
      </body>
  )
}
