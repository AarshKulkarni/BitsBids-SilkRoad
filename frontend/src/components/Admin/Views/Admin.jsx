import React from 'react';
import { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { setLoggedIn } from '../../../context/authSlice';

export default function Dashboard() {

  const [input, setInput] = useState("");
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [hostel,setHostel] = useState("");
    const [phno,setPhno] = useState("");
    const [email,setEmail] = useState("");

  const dispatch = useDispatch();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
        setName(user.name);
        setEmail(user.email);
        setPhno(user.phoneNumber);
        
        //if user exists
        dispatch(setLoggedIn);
        
    }
}, [])



  return (
    <div>
      <div className="px-4 sm:px-0">
        <h3 className="text-4xl  leading-7 text-white">User Information</h3>
      </div>
      <div className="mt-6 border-t border-gray-100">
        <dl className="divide-y divide-gray-100">
          <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
            <dt className="text-2xl font-medium leading-6 text-white">Full name</dt>
            <dd className="mt-1 text-1xl leading-6 text-gray-400 sm:col-span-2 sm:mt-0">{name}</dd>
          </div>
          <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
            <dt className="text-2xl font-medium leading-6 text-white">Phone Number</dt>
            <dd className="mt-1 text-1xl leading-6 text-gray-400 sm:col-span-2 sm:mt-0">{phno}</dd>
          </div>
          <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
            <dt className="text-2xl font-medium leading-6 text-white">Email address</dt>
            <dd className="mt-1 text-1xl leading-6 text-gray-400 sm:col-span-2 sm:mt-0">{email}</dd>
          </div>
          <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
            <dt className="text-2xl font-medium leading-6 text-white">Hostel Name</dt>
            <dd className="mt-1 text-1xl leading-6 text-gray-400 sm:col-span-2 sm:mt-0">Vishwakarma</dd>
          </div>
        </dl>
      </div>
    </div>
  )
}

