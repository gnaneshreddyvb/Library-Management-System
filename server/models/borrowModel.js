import mongoose from "mongoose";

const borrowSchema = new mongoose.Schema({
  user: {
    id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    name: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true
    }
    // ✅ Removed price from user — it belongs to book
  },
  book: {
    id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Book",
      required: true
    },
    dueDate: {        // ✅ Added
      type: Date
    },
    price: {          // ✅ Added
      type: Number
    }
  },
  borrowDate: {
    type: Date,
    default: Date.now
  },
  returnDate: {
    type: Date,
    default: null
  },
  fine: {
    type: Number,
    default: 0
  },
  notified: {
    type: Boolean,
    default: false
  }
}, { timestamps: true });

export const Borrow = mongoose.model("Borrow", borrowSchema);