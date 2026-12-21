import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Book title is required."],
      trim: true,
      maxlength: [150, "Book title cannot exceed 150 characters."],
    },
    author: {
      type: String,
      required: [true, "Author name is required."],
      trim: true,
      minlength: [2, "Author name must be at least 2 characters long."],
      maxlength: [100, "Author name cannot exceed 100 characters."],
    },
    isbn: {
      type: String,
      trim: true,
      uppercase: true,
      validate: {
        validator: function (val) {
          return !val || /^(?:\d{9}[\dX]|\d{13})$/.test(val);
        },
        message: "ISBN must consist of exactly 10 or 13 digits.",
      },
      default: "",
    },
    category: {
      type: String,
      trim: true,
      required: [true, "Book category is required."],
      enum: {
        values: [
          "Fiction",
          "Non-Fiction",
          "Technology",
          "Self-Development",
          "History",
          "Other",
        ],
        message:
          'The category "{VALUE}" is not valid. Please select an available category.',
      },
    },
    publisher: {
      type: String,
    },
    publishedYear: {
      type: Number,
      validate: {
        validator: function (val) {
          const currentYear = new Date().getFullYear();
          return val >= 1000 && val <= currentYear;
        },
        message: "Publication year must be between 1000 and the current year.",
      },
    },
    pageCount: {
      type: Number,
      min: [1, "Page count must be at least 1."],
      default: 0,
    },
    status: {
      type: String,
      enum: {
        values: ["Unread", "Reading", "Completed"],
        message: 'The reading status "{VALUE}" is not valid.',
      },
      default: "Unread",
    },
    rating: {
      type: Number,
      min: [0, "Rating cannot be lower than 0."],
      max: [5, "Rating cannot exceed 5."],
      default: 0,
    },
    notes: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  },
);

// Membuat Model dari Schema
const Book = mongoose.model("Book", bookSchema);

export default Book;
