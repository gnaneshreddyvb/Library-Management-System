import React, { useEffect, useState } from "react";
import logo from "../assets/black-logo.png";
import logo_with_title from "../assets/logo-with-title.png";
import { useDispatch, useSelector } from "react-redux";
import { forgotPassword, resetAuthSlice } from "../store/slices/authSlice";
import { toast } from "react-toastify";
import { Link, Navigate, useNavigate } from "react-router-dom";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");

  const dispatch = useDispatch();
  const navigateTo = useNavigate();

  const { loading, error, message, user, isAuthenticated } = useSelector(
    (state) => state.auth
  );

  const handleForgotPassword = (e) => {
    e.preventDefault();
    dispatch(forgotPassword(email));
  };

  useEffect(() => {
    if (message){
      toast.success(message);
      dispatch(resetAuthSlice());
    }
    if (error) {
      toast.error(error);
      dispatch(resetAuthSlice());
    }
  }, [dispatch, isAuthenticated, error, loading, message, email, navigateTo]);

      //   if (isAuthenticated) {
      //   return <Navigate to={"/"} />;
      // }

  return (
    <>
      <div className="flex flex-col justify-center h-screen overflow-hidden md:flex-row">
        {/* LEFT SIDE */}
        <div className="relative items-center rounded-tr-[80px] rounded-br-[80px] justify-center hidden w-full p-8 text-white bg-black md:flex md:w-1/2 overflow-hidden">
          <div className="text-center ">
            <div className="flex justify-center mb-12">
              <img
                src={logo_with_title}
                alt="logo"
                className="w-auto mb-12 h-44"
              />
            </div>
            <h3 className="text-gray-300 mb-12 max-w-[320px] mx-auto text-3xl font-medium leading-10">
              Your Premier Digital Library For Borrowing And Reading Books
            </h3>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="relative flex items-center justify-center w-full p-8 bg-white md:w-1/2">
          <Link
            to={"/login"}
            className="fixed z-10 px-4 py-2 font-bold text-center transition duration-300 border-2 border-black rounded-3xl w-52 top-10 left-10 hover:bg-black hover:text-white"
          >
            Back
          </Link>
          <div className="w-full max-w-sm">
            <div className="flex items-center justify-center mb-12">
              <div className="flex items-center justify-center rounded-full">
                <img src={logo} alt="logo" className="w-auto h-24" />
              </div>
            </div>

            <form onSubmit={handleForgotPassword}>
              <div className="mb-4">
                <label className="block mb-1 text-sm font-medium text-gray-700">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-2 font-bold text-white transition duration-300 bg-black border-2 border-black rounded-3xl hover:bg-white hover:text-black"
              >
                {loading ? "Sending..." : "Send Reset Link"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default ForgotPassword;