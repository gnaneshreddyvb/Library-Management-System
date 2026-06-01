import React, { useEffect, useState } from "react";
import { BookA, NotebookPen } from "lucide-react";
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { fetchAllBorrowedBooks, resetBorrowSlice } from "../store/slices/borrowSlice";
import { fetchAllBooks, resetBookSlice } from "../store/slices/bookSlice";
import {
  toggleAddBookPopup,
  toggleReadBookPopup,
  toggleRecordBookPopup
} from "../store/slices/popUpSlice";
import Header from '../layout/Header';
import AddBookPopup from "../popups/AddBookPopup";
import ReadBookPopup from "../popups/ReadBookPopup";
import RecordBookPopup from "../popups/RecordBookPopup";

const BookManagement = () => {
  const dispatch = useDispatch();

  const { loading, error, message, books } = useSelector((state) => state.book);
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const { addBookPopup, readBookPopup, recordBookPopup } = useSelector((state) => state.popup);
  const {
    loading: borrowSliceLoading,
    error: borrowSliceError,
    message: borrowSliceMessage
  } = useSelector((state) => state.borrow);

  const [readBook, setReadBook] = useState({});
  const openReadPopup = (id) => {
    const book = books.find(book => book._id === id);
    setReadBook(book);
    dispatch(toggleReadBookPopup());
  };

  const [borrowBookId, setBorrowBookId] = useState("");
  const openRecordBookPopup = (bookId) => {
    setBorrowBookId(bookId);
    dispatch(toggleRecordBookPopup());
  };

  useEffect(() => {
    dispatch(fetchAllBooks());
    dispatch(fetchAllBorrowedBooks());
  }, []);

  useEffect(() => {
    if (message || borrowSliceMessage) {
      toast.success(message || borrowSliceMessage);
      dispatch(fetchAllBooks());
      dispatch(fetchAllBorrowedBooks());
      dispatch(resetBorrowSlice());
      dispatch(resetBookSlice());
    }
    if (error || borrowSliceError) {
      toast.error(error || borrowSliceError);
      dispatch(resetBookSlice());
      dispatch(resetBorrowSlice());
    }
  }, [dispatch, message, error, loading, borrowSliceError, borrowSliceMessage, borrowSliceLoading]);

  const [searchedKeyword, setSearchedKeyword] = useState("");
  const handleSearch = (e) => {
    setSearchedKeyword(e.target.value.toLowerCase());
  };

  const searchedBooks = books.filter((book) =>
    book.title.toLowerCase().includes(searchedKeyword)
  );

  return (
    <main className="relative flex-1 p-6 pt-28">
      <Header />

      {/* Sub Header */}
      <header className="flex flex-col gap-3 md:flex-row md:justify-between md:items-center">
        <h2 className="text-xl font-medium md:text-2xl md:font-semibold">
          {user && user.role === "Admin" ? "Book Management" : "Books"}
        </h2>
        <div className="flex flex-col space-y-4 lg:flex-row lg:space-y-0 lg:space-x-4">
          {isAuthenticated && user?.role === "Admin" && (
            <button
              onClick={() => dispatch(toggleAddBookPopup())}
              className="relative flex items-center justify-center w-full gap-4 px-4 py-2 text-white bg-black p-14 sm:w-52 hover:bg-gray-800"
            >
              <span className="bg-white flex justify-center items-center overflow-hidden rounded-full text-black w-[25px] h-[25px] text-[27px] absolute left-5">
                +
              </span>
              Add Book
            </button>
          )}
          <input
            type="text"
            placeholder="Search books..."
            onChange={handleSearch}
          />
        </div>
      </header>

      {/* Table */}
      {searchedBooks && searchedBooks.length > 0 ? (
        <div className="mt-6 overflow-auto bg-white rounded-md shadow-lg">
          <table className="min-w-full border-collapse">
            <thead>
              <tr className="bg-gray-200">
                <th className="px-4 py-2 text-left">ID</th>
                <th className="px-4 py-2 text-left">Name</th>
                <th className="px-4 py-2 text-left">Author</th>
                {isAuthenticated && user?.role === "Admin" && (
                  <th className="px-4 py-2 text-left">Quantity</th>
                )}
                <th className="px-4 py-2 text-left">Price</th>
                <th className="px-4 py-2 text-left">Availability</th>
                {isAuthenticated && user?.role === "Admin" && (
                  <th className="px-4 py-2 text-center">Record Book</th>
                )}
              </tr>
            </thead>
            <tbody>
              {searchedBooks.map((book, index) => (
                <tr
                  key={book._id}
                  className="border-t border-gray-100 cursor-pointer hover:bg-gray-50"
                  onClick={() => user?.role !== "Admin" ? openReadPopup(book._id) : null}
                >
                  <td className="px-4 py-2">{index + 1}</td>
                  <td className="px-4 py-2">{book.title}</td>
                  <td className="px-4 py-2">{book.author}</td>
                  {isAuthenticated && user?.role === "Admin" && (
                    <td className="px-4 py-2">{book.quantity}</td>
                  )}
                  <td className="px-4 py-2">{book.price}</td>
                  <td className="px-4 py-2">{book.availability}</td>

                  {/* Admin: show view + record icons */}
                  {isAuthenticated && user?.role === "Admin" && (
                    <td
                      className="px-4 py-2 text-center"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="flex items-center justify-center gap-3">
                        <BookA
                          className="cursor-pointer hover:text-blue-500"
                          onClick={() => openReadPopup(book._id)}
                        />
                        <NotebookPen
                          className="cursor-pointer hover:text-green-500"
                          onClick={() => openRecordBookPopup(book._id)}
                        />
                      </div>
                    </td>
                  )}

                  {/* User: show record icon only */}
                  {isAuthenticated && user?.role === "User" && (
                    <td
                      className="px-4 py-2 text-center"
                      onClick={(e) => {
                        e.stopPropagation();
                        openRecordBookPopup(book._id);
                      }}
                    >
                      <NotebookPen />
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <h2>No books found.</h2>
      )}

      {/* Popups */}
      {addBookPopup && <AddBookPopup />}
      {readBookPopup && <ReadBookPopup book={readBook} />}
      {recordBookPopup && <RecordBookPopup bookId={borrowBookId} />}
    </main>
  );
};

export default BookManagement;