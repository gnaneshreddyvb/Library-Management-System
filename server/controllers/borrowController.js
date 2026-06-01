import { catchAsyncErrors } from "../middlewares/catchAsyncErrors.js";
import ErrorHandler from "../middlewares/errorMiddleware.js";
import { Borrow } from "../models/borrowModel.js";
import { Book } from "../models/bookModel.js";
import { User } from "../models/userModel.js";
import { callbackPromise } from "nodemailer/lib/shared/index.js";
import { calculateFine } from "../utils/fineCalculator.js";

export const borrowedBooks = catchAsyncErrors(async (req, res, next) => {
  const borrows = await Borrow.find({ "user.id": req.user._id });

  res.status(200).json({
    success: true,
    borrows
  });
});

export const recordBorrowedBook = catchAsyncErrors(async (req, res, next) => {

  const { id } = req.params;
  const { email } = req.body;

  const book = await Book.findById(id);
  if (!book) {
    return next(new ErrorHandler("Book not found.", 404));
  }

  const user = await User.findOne({ email });
  if (!user) {
    return next(new ErrorHandler("User not found.", 404));
  }

  if (book.quantity === 0) {
    return next(new ErrorHandler("Book is currently unavailable.", 400));
  }

  const isAlreadyBorrowed = user.borrowedBooks.find(
    borrow => borrow.bookId.toString() === id && borrow.returned === false
  );

  if (isAlreadyBorrowed) {
    return next(new ErrorHandler("You have already borrowed this book.", 400));
  }
 
  book.quantity -= 1;
  book.availability = book.quantity > 0 ? true : false;
  await book.save();

  user.borrowedBooks.push({
    bookId: book._id,
    bookTitle: book.title,
    borrowDate: new Date(),
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // ✅ Bug 3 fixed
  });
  await user.save();

  const borrow = await Borrow.create({
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
    },
    book: {
      id: book._id,
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // ✅ Bug 3 fixed
      price: book.price,
    },
  });

  res.status(201).json({
    success: true,
    message: "Book borrowed successfully.",
    borrow,
  });
});

export const getBorrowedBooksForAdmin = catchAsyncErrors(async (req, res, next) => {
  const borrowedBooks = await Borrow.find();  // ✅ Capital "Borrow"

  res.status(200).json({
    success: true,
    borrowedBooks
  });
});

export const returnBorrowedBook = catchAsyncErrors(async (req, res, next) => {
  const { bookId } = req.params;  // ✅ match route param :bookId
  const { email } = req.body;

  console.log("bookId from params:", bookId);

  const book = await Book.findById(bookId);  // ✅ use bookId, store in "book"
  console.log("book found:", book);

  if (!book) {
    return next(new ErrorHandler("Book not found.", 404));
  }

  const user = await User.findOne({ email, accountVerified: true });
  if (!user) {
    return next(new ErrorHandler("User not found.", 404));
  }

  const borrowedBook = user.borrowedBooks.find(
    borrow => borrow.bookId.toString() === bookId && !borrow.returned  // ✅ use bookId
  );
  if (!borrowedBook) {
    return next(new ErrorHandler("You have not borrowed this book.", 404));
  }

  borrowedBook.returned = true;
  await user.save();

  book.quantity += 1;
  book.availability = true;
  await book.save();

  const borrow = await Borrow.findOne({
    "user.email": email,
    "book.id": bookId,  // ✅ use bookId
    returnDate: null
  });
  if (!borrow) {
    return next(new ErrorHandler("Borrow record not found.", 404));
  }

  borrow.returnDate = new Date();
  const fine = calculateFine(borrow.borrowDate);  // ✅ pass borrowDate not dueDate
  borrow.fine = fine;
  await borrow.save();

  res.status(200).json({
    success: true,
    message: fine !== 0
      ? `Book returned successfully. Total charges including fine: $${fine + book.price}`
      : `Book returned successfully. Total charges: $${book.price}`,
    fine
  });
});