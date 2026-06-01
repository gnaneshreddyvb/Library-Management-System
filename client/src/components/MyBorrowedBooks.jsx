import React, { useState } from "react";
import { BookA } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toggleReadBookPopup } from "../store/slices/popUpSlice";
import Header from "../layout/Header";
import ReadBookPopup from "../popups/ReadBookPopup";

const MyBorrowedBooks = () => {
  const dispatch = useDispatch();

  const { books } = useSelector((state) => state.book);
  const { userBorrowedBooks } = useSelector((state) => state.borrow);
  const { readBookPopup } = useSelector((state) => state.popup);

  const [readBook, setReadBook] = useState({});
  const openReadPopup = (id) => {
    const book = books.find((book) => book._id === id);
    setReadBook(book);
    dispatch(toggleReadBookPopup());
  };

  const [filter, setFilter] = useState("returned");

  const returnedBooks = userBorrowedBooks?.filter((book) => book.returnDate);
  const nonReturnedBooks = userBorrowedBooks?.filter((book) => !book.returnDate);
  const booksToDisplay = filter === "returned" ? returnedBooks : nonReturnedBooks;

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
            onClick={() => setFilter("returned")}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              filter === "returned"
                ? "bg-black text-white"
                : "bg-gray-200 text-black hover:bg-gray-300"
            }`}
          >
            Returned Books
          </button>
          <button
            onClick={() => setFilter("notReturned")}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              filter === "notReturned"
                ? "bg-black text-white"
                : "bg-gray-200 text-black hover:bg-gray-300"
            }`}
          >
            Non-Returned Books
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
                <th className="px-4 py-2 text-left">Book Title</th>
                <th className="px-4 py-2 text-left">Date & Time</th>
                <th className="px-4 py-2 text-left">Due Date</th>
                <th className="px-4 py-2 text-left">Returned</th>
                <th className="px-4 py-2 text-left">View</th>
              </tr>
            </thead>
            <tbody>
              {booksToDisplay.map((borrowedBook, index) => {
                const bookDetails = books.find(
                  (b) => b._id === borrowedBook.book?.id
                );
                return (
                  <tr
                    key={borrowedBook._id}
                    className={`border-t border-gray-100 ${
                      (index + 1) % 2 === 0 ? "bg-gray-50" : ""
                    }`}
                  >
                    <td className="px-4 py-2">{index + 1}</td>
                    <td className="px-4 py-2">
                      {bookDetails?.title || borrowedBook.book?.id}
                    </td>
                    <td className="px-4 py-2">{borrowedBook.borrowDate}</td>
                    <td className="px-4 py-2">{borrowedBook.book?.dueDate}</td>
                    <td className="px-4 py-2"> 
                      <span
                        className={`px-2 py-1 text-xs font-semibold rounded ${
                          borrowedBook.returnDate
                            ? "bg-green-100 text-green-700"
                            : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        {borrowedBook.returnDate ? "Yes" : "No"}
                      </span>
                    </td>
                    <td className="px-4 py-2">
                      <BookA
                        className="cursor-pointer"
                        onClick={() => openReadPopup(borrowedBook.book?.id)}
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center gap-3 mt-6 text-gray-500">
          <BookA className="w-12 h-12" />
          <h2 className="text-lg font-medium">
            No {filter === "returned" ? "returned" : "pending"} books found.
          </h2>
        </div>
      )}

      {readBookPopup && <ReadBookPopup book={readBook} />}
    </main>
  );
};

export default MyBorrowedBooks;