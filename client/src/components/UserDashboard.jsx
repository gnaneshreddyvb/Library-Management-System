import React, { useEffect, useState } from "react";
import logo_with_title from "../assets/logo-with-title-black.png";
import returnIcon from "../assets/redo.png";
import browseIcon from "../assets/pointing.png";
import bookIcon from "../assets/book-square.png";
import { Pie } from "react-chartjs-2";
import { useSelector } from "react-redux";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  LineElement,
  PointElement,
  ArcElement,
} from "chart.js";
import logo from "../assets/black-logo.png";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  LineElement,
  PointElement,
  ArcElement
);

const UserDashboard = () => {
  const { userBorrowedBooks } = useSelector((state) => state.borrow);

  const [totalBorrowedBooks, setTotalBorrowedBooks] = useState(0);
  const [totalReturnedBooks, setTotalReturnedBooks] = useState(0);

  useEffect(() => {
    const borrowed = userBorrowedBooks?.filter((book) => !book.returnDate);
    const returned = userBorrowedBooks?.filter((book) => book.returnDate);
    setTotalBorrowedBooks(borrowed?.length || 0);
    setTotalReturnedBooks(returned?.length || 0);
  }, [userBorrowedBooks]);

  const data = {
    labels: ["Total Borrowed Books", "Total Returned Books"],
    datasets: [
      {
        data: [totalBorrowedBooks, totalReturnedBooks],
        backgroundColor: ["#3D3E3E", "#151619"],
      },
    ],
  };

  return (
    <main className="relative flex-1 p-6 pt-28">
      <div className="flex flex-col xl:flex-row gap-7">
        
        {/* LEFT SIDE */}
        <div className="flex flex-col flex-1 gap-7">
          
          {/* Top Cards Row */}
          <div className="flex flex-col lg:flex-row gap-7">
            
            {/* Borrowed + Returned Cards */}
            <div className="flex flex-col flex-1 gap-7">
              {/* Borrowed Card */}
              <div className="flex items-center gap-3 bg-white p-5 min-h-[120px] rounded-lg transition hover:shadow-inner duration-300">
                <span className="w-[2px] bg-black self-stretch"></span>
                <span className="bg-gray-200 min-h-[80px] min-w-[80px] flex justify-center items-center rounded-lg">
                  <img src={bookIcon} alt="book-icon" className="w-8 h-8" />
                </span>
                <p className="text-lg font-semibold xl:text-xl">
                  Your Borrowed Book List
                </p>
              </div>

              {/* Returned Card */}
              <div className="flex items-center gap-3 bg-white p-5 min-h-[120px] rounded-lg transition hover:shadow-inner duration-300">
                <span className="w-[2px] bg-black self-stretch"></span>
                <span className="bg-gray-200 min-h-[80px] min-w-[80px] flex justify-center items-center rounded-lg">
                  <img src={returnIcon} alt="return-icon" className="w-8 h-8" />
                </span>
                <p className="text-lg font-semibold xl:text-xl">
                  Your Returned Book List
                </p>
              </div>
            </div>

            {/* Browse Card */}
            <div className="flex flex-1">
              <div className="flex items-center w-full gap-3 p-5 transition duration-300 bg-white rounded-lg hover:shadow-inner">
                <span className="w-[2px] bg-black self-stretch"></span>
                <span className="bg-gray-200 min-h-[80px] min-w-[80px] flex justify-center items-center rounded-lg">
                  <img src={browseIcon} alt="browse-icon" className="w-8 h-8" />
                </span>
                <p className="text-lg font-semibold xl:text-xl">
                  Lets browse books inventory
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Logo */}
          <div className="hidden mt-auto lg:block">
            <img src={logo_with_title} alt="logo" className="w-52" />
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex flex-col gap-7 xl:w-[350px]">
          
          {/* Pie Chart */}
          <div className="flex items-center justify-center p-5 bg-white rounded-lg">
            <Pie
              data={data}
              options={{ cutout: 0 }}
              className="max-w-[250px]"
            />
          </div>

          {/* Stats Box */}
          <div className="flex items-center p-6 bg-white rounded-lg gap-5 min-h-[120px]">
            <img src={logo} alt="logo" className="w-auto h-12" />
            <span className="w-[2px] bg-black self-stretch"></span>
            <div className="flex flex-col gap-4">
              <p className="flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-[#3D3E3E]"></span>
                <span className="text-sm font-medium">
                  Borrowed: {totalBorrowedBooks}
                </span>
              </p>
              <p className="flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-[#151619]"></span>
                <span className="text-sm font-medium">
                  Returned: {totalReturnedBooks}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Quote Section */}
      <div className="relative flex items-center justify-center text-lg font-semibold bg-white mt-7 p-7 sm:text-xl xl:text-3xl min-h-40 rounded-2xl">
        <h4 className="text-center text-gray-800">
          A reader lives a thousand lives before he dies. The man who never reads lives only one.
        </h4>
        <p className="absolute text-sm text-gray-500 right-6 bottom-3">
          ~ BookWorm Team
        </p>
      </div>
    </main>
  );
};

export default UserDashboard;