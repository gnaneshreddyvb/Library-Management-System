import React, { useEffect, useState } from "react";
import { PiKeyReturnBold } from "react-icons/pi";
import { FaSquareCheck } from "react-icons/fa6";
import { useDispatch, useSelector } from "react-redux";
import { toggleReturnBookPopup } from "../store/slices/popUpSlice";
import { toast } from "react-toastify";
import { fetchAllBooks, resetBookSlice } from "../store/slices/bookSlice";
import { fetchAllBorrowedBooks, resetBorrowSlice } from "../store/slices/borrowSlice";
import ReturnBookPopup from "../popups/ReturnBookPopup";
import Header from "../layout/Header";

const Catalog = () => {
  const dispatch = useDispatch();

  const { returnBookPopup } = useSelector((state) => state.popup);
  const { books } = useSelector((state) => state.book); 
  const { loading, error, allBorrowedBooks, message } = useSelector(
    (state) => state.borrow
  );

  const [filter, setFilter] = useState("borrowed");

  const formatDateAndTime = (timeStamp) => {
    const date = new Date(timeStamp);
    const formattedDate = `${String(date.getDate()).padStart(2, "0")}-${String(
      date.getMonth() + 1
    ).padStart(2, "0")}-${String(date.getFullYear())}`;
    const formattedTime = `${String(date.getHours()).padStart(2, "0")}:${String(
      date.getMinutes()
    ).padStart(2, "0")}:${String(date.getSeconds()).padStart(2, "0")}`;
    return `${formattedDate} ${formattedTime}`;
  };

  const formatDate = (timeStamp) => {
    const date = new Date(timeStamp);
    return `${String(date.getDate()).padStart(2, "0")}-${String(
      date.getMonth() + 1
    ).padStart(2, "0")}-${String(date.getFullYear())}`;
  };

  const currentDate = new Date();
  const borrowedBooks = allBorrowedBooks?.filter(
    (book) => !book.returnDate
  );
  const overdueBooks = allBorrowedBooks?.filter((book) => {
    const dueDate = new Date(book.dueDate);
    return !book.returnDate && dueDate < currentDate;
  });

  const booksToDisplay = filter === "borrowed" ? borrowedBooks : overdueBooks;

  const [email, setEmail] = useState("");
  const [borrowedBookId, setBorrowedBookId] = useState("");
  const openReturnBookPopup = (bookId, email) => {
    setBorrowedBookId(bookId);
    setEmail(email);
    dispatch(toggleReturnBookPopup());
  };

  useEffect(() => {
    dispatch(fetchAllBorrowedBooks());
  }, [dispatch]);

  useEffect(() => {
    if (message) {
      toast.success(message);
      dispatch(fetchAllBooks());
      dispatch(fetchAllBorrowedBooks());
      dispatch(resetBookSlice());
      dispatch(resetBorrowSlice());
    }
    if (error) {
      toast.error(error);
      dispatch(resetBorrowSlice());
    }
  }, [dispatch, error, loading, message]);

  return (
    <main className="relative flex-1 p-6 pt-28">
      <Header />

      {/* Sub Header */}
      <header className="flex flex-col gap-3 md:flex-row md:justify-between md:items-center">
        <h2 className="text-xl font-medium md:text-2xl md:font-semibold">
          Borrowed Books
        </h2>
        <div className="flex gap-2">
          <button
            onClick={() => setFilter("borrowed")}
            className={`px-4 py-2 text-sm font-medium transition-colors rounded-tl-md rounded-bl-md ${
              filter === "borrowed"
                ? "bg-black text-white border-black"
                : "bg-gray-200 text-black hover:bg-gray-300"
            }`}
          >
            Borrowed Books
          </button>
          <button
            onClick={() => setFilter("overdue")}
            className={`px-4 py-2 text-sm font-medium transition-colors rounded-tr-md rounded-br-md ${
              filter === "overdue"
                ? "bg-black text-white border-black"
                : "bg-gray-200 text-black hover:bg-gray-300"
            }`}
          >
            Overdue Books
          </button>
        </div>
      </header>

      {/* Table */}
      {booksToDisplay && booksToDisplay.length > 0 ? (
        <div className="mt-6 overflow-auto bg-white rounded-md shadow-lg">
          <table className="min-w-full border-collapse">
            <thead>
  <tr className="bg-gray-200">
    <th className="px-4 py-2 text-left">ID</th>
    <th className="px-4 py-2 text-left">Username</th>
    <th className="px-4 py-2 text-left">Email</th>
    <th className="px-4 py-2 text-left">Price</th>
    <th className="px-4 py-2 text-left">Due Date</th>
    <th className="px-4 py-2 text-left">Date & Time</th>
    <th className="px-4 py-2 text-left">Return</th>
  </tr>
</thead>
<tbody>
  {booksToDisplay.map((book, index) => (
    <tr
      key={index}
      className={`border-t border-gray-100 ${(index + 1) % 2 === 0 ? "bg-gray-50" : ""}`}
    >
      <td className="px-4 py-2">{index + 1}</td>
      <td className="px-4 py-2">{book.user?.name}</td>
      <td className="px-4 py-2">{book.user?.email}</td>
      <td className="px-4 py-2">{book.book?.price}</td>
      <td className="px-4 py-2">{book.dueDate ? formatDate(book.dueDate) : "N/A"}</td>
      <td className="px-4 py-2">{book.borrowDate ? formatDateAndTime(book.borrowDate) : "N/A"}</td>
      <td className="px-4 py-2">
        {book.returnDate ? (
          <FaSquareCheck className="text-xl text-green-500" />
        ) : (
          <PiKeyReturnBold
            className="text-xl text-blue-500 cursor-pointer"
          onClick={() => openReturnBookPopup(book.book?.id, book.user?.email)}
          />
        )}
      </td>
    </tr>
  ))}
</tbody> 
          </table>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center gap-3 mt-6 text-gray-500">
          <h2 className="text-lg font-medium">
            No {filter === "borrowed" ? "borrowed" : "overdue"} books found.
          </h2>
        </div>
      )}

      {returnBookPopup && (
       <ReturnBookPopup email={email} bookId={borrowedBookId} />
      )}
    </main>
  );
};


export default Catalog;