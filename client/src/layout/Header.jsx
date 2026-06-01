import React, { useEffect, useState } from "react";
import settingIcon from "../assets/setting.png";
import userIcon from "../assets/user.png";
import { useDispatch, useSelector } from "react-redux";
import { toggleSettingPopup } from "../store/slices/popupSlice";

const Header = () => {
  const dispatch = useDispatch();
 const { user } = useSelector((state) => state.auth);

  const [currentTime, setCurrentTime] = useState("");
  const [currentDate, setCurrentDate] = useState("");

  useEffect(() => {
    const updateDateAndTime = () => {
      const now = new Date();
      const hours = now.getHours().toString().padStart(2, "0");
      const minutes = now.getMinutes().toString().padStart(2, "0");
      const ampm = now.getHours() >= 12 ? "PM" : "AM";
      setCurrentTime(`${hours}:${minutes} ${ampm}`);

      const options = { year: "numeric", month: "short", day: "numeric" };
      setCurrentDate(now.toLocaleDateString("en-US", options));
    };

    updateDateAndTime();
    const intervalId = setInterval(updateDateAndTime, 1000);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <>
      <header className="absolute top-0 left-0 flex items-center justify-between w-full px-6 py-4 bg-white shadow-md">
        {/* LEFT SIDE */}
        <div className="flex items-center gap-2">
          <img src={userIcon} alt="userIcon" className="w-8 h-8" />
          <div className="flex flex-col">
            <span className="text-sm font-medium sm:text-lg lg:text-xl sm:font-semibold">
              {user && user.name}
            </span>
            <span className="text-sm font-medium sm:text-lg sm:font-medium">
              {user && user.role}
            </span>
            {/* <span>Gnanesh Reddy VB </span>
      <span>Admin</span> */}
          </div>
        </div>

        {/* RIGHT SIDE */}
        {/* RIGHT SIDE */}
<div className="items-center hidden gap-2 md:flex">
  <div className="flex flex-col items-end text-sm font-semibold lg:text-base">
    <span>{currentTime}</span>
    <span>{currentDate}</span>
  </div>
  
  <span className="bg-black h-14 w-[2px]"></span>
  
  <img
    src={settingIcon}
    alt="settingIcon"
    className="w-8 h-8 cursor-pointer"
    onClick={() => dispatch(toggleSettingPopup())}
  />
</div>
      </header>
    </>
  );
};

export default Header;
