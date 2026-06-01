import React, { useState, useEffect } from "react";
import logo from "../assets/black-logo.png";
import logo_with_title from "../assets/logo-with-title.png";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { otpVerification, resetAuthSlice } from "../store/slices/authSlice";
import { toast } from "react-toastify";
import { Navigate } from "react-router-dom";

const OTP = () => {
  const { email } = useParams();
  const [otp, setOtp] = useState("");

  const dispatch = useDispatch();
  const { loading, error, message, user, isAuthenticated } = useSelector(
    (state) => state.auth
  );

  const handleOtpVerification = (e) => {
    e.preventDefault();
    dispatch(otpVerification(email, otp));
  };

  useEffect(() => {
    // if (message) {
    //   toast.success(message);
    // }
    if (error) {
      toast.error(error);
      dispatch(resetAuthSlice());
    }
  }, [dispatch, isAuthenticated, error, loading,message]);

  if (isAuthenticated) {
    return <Navigate to={"/"} />;
  }

  return (
    <>
      <div className="flex flex-col justify-center h-screen md:flex-row">
        {/* LEFT SIDE */}
        <div className="relative flex items-center justify-center w-full p-8 bg-white md:w-1/2">
          <Link
            to={"/Register"}
            className="fixed z-10 px-4 py-2 font-bold text-center transition duration-300 border-2 border-black rounded-3xl w-52 top-10 left-10 hover:bg-black hover:text-white"
          >
            Back
          </Link>
          <div className="w-full max-w-sm">
            <div className="flex justify-center mb-12">
              <div className="flex items-center justify-center rounded-full">
                <img src={logo} alt="logo" className="w-auto h-24" />
              </div>
            </div>
            <h1 className="mb-12 overflow-hidden text-4xl font-medium text-center">
              Check Your MailBox
            </h1>
            <p className="mb-12 text-center text-gray-800">
              Please Enter The OTP To Proceed
            </p>
            <form onSubmit={handleOtpVerification}>
              <div className="mb-4">
                <input
                  type="number"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="OTP"
                  className="w-full px-4 py-3 border border-black rounded-md focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full px-4 py-2 font-semibold text-white bg-blue-500 rounded-md hover:bg-blue-600"
              >
                VERIFY
              </button>
            </form>
          </div>
        </div>

        {/* RIGHT SIDE (Sign Up Prompt) */}
        <div className="flex flex-col items-center justify-center w-full p-8 md:w-1/2 bg-slate-900">
          <div className="flex flex-col items-center max-w-sm gap-6 text-center">
            {/* Logo Wrapper */}
            <div className="flex items-center justify-center w-48 h-auto">
              <img
                src={logo_with_title}
                alt="logo"
                className="object-contain w-full h-full"
              />
            </div>
            <h2 className="text-xl font-bold text-white">
              New to our Platform?
            </h2>
            <p className="-mt-4 text-sm text-slate-400">
              Sign up now to unlock full access to the Library Management System.
            </p>
            <Link
              to={"/register"}
              className="w-full block text-center px-6 py-2.5 font-semibold text-white bg-blue-500 rounded-md hover:bg-blue-600 transition duration-200"
            >
              SIGN UP
            </Link>
          </div>
        </div>
      </div> 
    </>
  );
};

export default OTP;