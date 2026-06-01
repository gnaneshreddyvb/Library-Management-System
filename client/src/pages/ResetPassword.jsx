import React, { useEffect, useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import logo from "../assets/black-logo.png";
import logo_with_title from "../assets/logo-with-title.png";
import { useDispatch, useSelector } from "react-redux";
import { resetAuthSlice, resetPassword } from "../store/slices/authSlice";
import { toast } from "react-toastify";

const ResetPassword = () => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const { token } = useParams();
  const dispatch = useDispatch();
  const navigateTo = useNavigate();

  const { loading, error, message, isAuthenticated } = useSelector(
    (state) => state.auth
  );

const handleResetPassword = (e) => {
  e.preventDefault();

  if (password !== confirmPassword) {
    toast.error("Passwords do not match!");
    return;
  }

  if (password.length < 8) {
    toast.error("Password must be at least 8 characters!");
    return;
  }

  dispatch(resetPassword({ password, confirmPassword }, token));
};

  useEffect(() => {
    if (message) {
      toast.success(message);
      dispatch(resetAuthSlice());
      navigateTo("/login");
    }
    if (error) {
      toast.error(error);
      dispatch(resetAuthSlice());
    }
  }, [dispatch, isAuthenticated, error, loading, message,navigateTo]);

  if (isAuthenticated) {
    return <Navigate to={"/"} />;
  }

  return (
    <>
      <div className="flex flex-col justify-center h-screen overflow-hidden md:flex-row">
        {/* LEFT SIDE */}
        <div className="relative items-center rounded-tr-[80px] rounded-br-[80px] justify-center hidden w-full p-8 text-white bg-black md:flex md:w-1/2 overflow-hidden">
          <div className="text-center">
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
            to={"/forgot/password"}
            className="fixed z-10 px-4 py-2 font-bold text-center transition duration-300 border-2 border-black rounded-3xl w-52 top-10 left-10 hover:bg-black hover:text-white"
          >
            Back
          </Link>

          <div className="w-full max-w-sm">
            {/* Logo */}
            <div className="flex items-center justify-center mb-12">
              <div className="flex items-center justify-center rounded-full">
                <img src={logo} alt="logo" className="w-auto h-24" />
              </div>
            </div>

            <h2 className="mb-2 text-2xl font-bold text-center text-gray-800">
              Reset Password
            </h2>
            <p className="mb-8 text-sm text-center text-gray-500">
              Enter your new password below
            </p>

            {/* Reset Password Form */}
            <form onSubmit={handleResetPassword}>
              {/* New Password */}
              <div className="mb-4">
                <label className="block mb-1 text-sm font-medium text-gray-700">
                  New Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter new password"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  required
                />
              </div>

              {/* Confirm Password */}
              <div className="mb-6">
                <label className="block mb-1 text-sm font-medium text-gray-700">
                  Confirm Password
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm new password"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2 font-bold text-white transition duration-300 bg-black border-2 border-black rounded-3xl hover:bg-white hover:text-black"
              >
                {loading ? "Resetting..." : "Reset Password"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default ResetPassword;