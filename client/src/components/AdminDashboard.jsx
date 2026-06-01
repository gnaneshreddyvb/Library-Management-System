import React, { useState, useEffect } from "react";
import adminIcon from "../assets/pointing.png";
import usersIcon from "../assets/people-black.png";
import bookIcon from "../assets/book-square.png";
import { Pie } from "react-chartjs-2";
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
import { useSelector } from "react-redux";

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

const AdminDashboard = () => {
  const { user } = useSelector((state) => state.auth);
  const { users } = useSelector((state) => state.user);
  const { books } = useSelector((state) => state.book);
  const { allBorrowedBooks } = useSelector((state) => state.borrow);

  const [totalUsers, setTotalUsers] = useState(0);
  const [totalAdmin, setTotalAdmin] = useState(0);
  const [totalBooks, setTotalBooks] = useState(0);
  const [totalBorrowedBooks, setTotalBorrowedBooks] = useState(0);
  const [totalReturnedBooks, setTotalReturnedBooks] = useState(0);

  useEffect(() => {
    const numberOfUsers = users?.filter((u) => u.role === "User");
    const numberOfAdmins = users?.filter((u) => u.role === "Admin");
    setTotalUsers(numberOfUsers?.length || 0);
    setTotalAdmin(numberOfAdmins?.length || 0);
    setTotalBooks(books?.length || 0);

    const borrowed = allBorrowedBooks?.filter((book) => !book.returnDate);
    const returned = allBorrowedBooks?.filter((book) => book.returnDate);
    setTotalBorrowedBooks(borrowed?.length || 0);
    setTotalReturnedBooks(returned?.length || 0);
  }, [users, allBorrowedBooks, books]);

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

        {/* LEFT - Pie + Legend */}
        <div className="xl:w-[300px] flex flex-col gap-7">
          <div className="p-5 bg-white rounded-lg">
            <Pie data={data} options={{ cutout: 0 }} />
          </div>
          <div className="flex items-center gap-4 p-5 bg-white rounded-lg">
            <img src={logo} alt="logo" className="w-auto h-10" />
            <span className="w-[2px] bg-black self-stretch"></span>
            <div className="flex flex-col gap-3">
              <p className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#3D3E3E]"></span>
                <span className="text-sm">Total Borrowed Books</span>
              </p>
              <p className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#151619]"></span>
                <span className="text-sm">Total Returned Books</span>
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT - Cards + Profile + Quote */}
        <div className="flex flex-col flex-1 gap-7">

          {/* Top: Stat Cards + Profile side by side */}
          <div className="flex flex-col lg:flex-row gap-7">

            {/* Stat Cards */}
            <div className="flex flex-col flex-1 gap-4">

              {/* Users */}
              <div className="flex items-center gap-3 p-5 transition duration-300 bg-white rounded-lg hover:shadow-inner">
                <span className="bg-gray-200 min-h-[70px] min-w-[70px] flex justify-center items-center rounded-lg">
                  <img src={usersIcon} alt="users-icon" className="w-8 h-8" />
                </span>
                <span className="w-[2px] bg-black self-stretch"></span>
                <div className="flex flex-col gap-1">
                  <h4 className="text-3xl font-black">{totalUsers}</h4>
                  <p className="text-sm font-light text-gray-700">
                    Total User Base
                  </p>
                </div>
              </div>

              {/* Books */}
              <div className="flex items-center gap-3 p-5 transition duration-300 bg-white rounded-lg hover:shadow-inner">
                <span className="bg-gray-200 min-h-[70px] min-w-[70px] flex justify-center items-center rounded-lg">
                  <img src={bookIcon} alt="book-icon" className="w-8 h-8" />
                </span>
                <span className="w-[2px] bg-black self-stretch"></span>
                <div className="flex flex-col gap-1">
                  <h4 className="text-3xl font-black">{totalBooks}</h4>
                  <p className="text-sm font-light text-gray-700">
                    Total Book Count
                  </p>
                </div>
              </div>

              {/* Admins */}
              <div className="flex items-center gap-3 p-5 transition duration-300 bg-white rounded-lg hover:shadow-inner">
                <span className="bg-gray-200 min-h-[70px] min-w-[70px] flex justify-center items-center rounded-lg">
                  <img src={adminIcon} alt="admin-icon" className="w-8 h-8" />
                </span>
                <span className="w-[2px] bg-black self-stretch"></span>
                <div className="flex flex-col gap-1">
                  <h4 className="text-3xl font-black">{totalAdmin}</h4>
                  <p className="text-sm font-light text-gray-700">
                    Total Admin Count
                  </p>
                </div>
              </div>
            </div>

            {/* Profile Card */}
            <div className="flex flex-col items-center justify-center flex-1 gap-4 p-6 bg-white rounded-lg">
              <img
                src={user?.avatar?.url || logo}
                alt="avatar"
                className="object-cover w-32 h-32 rounded-full"
              />
              <h2 className="text-2xl font-semibold text-center">
                {user?.name}
              </h2>
              <p className="text-sm text-center text-gray-600">
                Welcome to your admin dashboard. Here you can manage all the
                settings and monitor the statistics.
              </p>
            </div>
          </div>

          {/* Quote */}
          <div className="relative flex items-center justify-center font-semibold bg-white p-7 min-h-40 rounded-2xl">
            <h4 className="text-lg text-center text-gray-800">
              Embarking on the journey of reading fosters personal growth,
              nurturing a path towards excellence and the refinement of
              character.
            </h4>
            <p className="absolute text-sm text-gray-500 right-6 bottom-3">
              ~ BookWorm Team
            </p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default AdminDashboard;