import React, { useEffect, useState } from "react";
import logo from "../assets/black-logo.png";
import logo_with_title from "../assets/logo-with-title.png";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { register, resetAuthSlice } from "../store/slices/authSlice";
import { Navigate } from "react-router-dom";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const navigateTo = useNavigate();

  const { loading, error, message, user, isAuthenticated } = useSelector(
    (state) => state.auth,
  );

  const handleRegister = (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append("name", name);
    data.append("email", email);
    data.append("password", password);
    dispatch(register(data));
  };

  useEffect(() => {
    if (message) {
      toast.success(message);
      dispatch(resetAuthSlice());
      navigateTo(`/otp-verification/${email}`);
    }
    if (error) {
      toast.error(error);
      dispatch(resetAuthSlice()); 
    }
  }, [dispatch, isAuthenticated, error, loading, message, email, navigateTo]);

  // if (isAuthenticated) {
  //   return <Navigate to={"/"} />;
  // }

  return (
    <>
      <div className="flex flex-col justify-center h-screen md:flex-row ">
        {/* LEFT SIDE */}
        <div className="hidden w-full text-white bg-black md:w-1/2 md:flex 
        flex-col items-center justify-center p-8 rounded-tr-[80px] rounded-br-[80px]">
          <div className="text-center h-[376px]">
            <div className="flex justify-center mb-12" >
              <img src={logo_with_title} alt="logo" className="w-auto mb-12 h-44" />
            </div>
            <p className="mb-12 text-gray-300">Already have Account? Sign in now.</p>
            <Link to="/login" className="px-8 py-2 font-semibold transition border-2 border-white rounded-lg hover:bg-white hover:text-black">SIGN IN</Link>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center justify-center w-full p-8 bg-white md:w-1/2">
          <div className="w-full max-w-sm">
            <div className="flex justify-center mb-12">
              <div className="flex flex-col-reverse items-center justify-center gap-5 sm:flex-row">
                <h3 className="overflow-hidden text-4xl font-medium">SIGN UP</h3>
                <img src={logo} alt="logo" className="object-cover w-24 h-auto" /> 
              </div>
              </div>
              <p className="mb-12 text-center text-gray-800">Please Provide Your Information For SIGN UP.</p>
              <form onSubmit={handleRegister} className="flex flex-col gap-6" >
                <div className="mb-2">
                  <input type="text" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} 
                  className="w-full px-4 py-3 border border-black rounded-md focus:outline-none " />
                </div>
                <div className="mb-2">
                  <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 border border-black rounded-md focus:outline-none" />
                </div>
                <div className="mb-2">
                  <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} 
                  className="w-full px-4 py-3 border border-black rounded-md focus:outline-none" />
                </div>
                <div className="block mt-5 md:hidden font-sem">
                <p >Already Have Account
                  <Link to="/login" className="ml-2 text-blue-500 hover:underline">Sign in</Link>
                </p>
                </div>
                <button type="submit" className="px-4 py-2 font-semibold text-white bg-blue-500 rounded-md hover:bg-blue-600">
                  SIGN UP
                </button>
              </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Register;
