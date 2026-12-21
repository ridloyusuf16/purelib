import Book from "../models/Book.js";
import mongoose from "mongoose";
import * as yup from "yup";
import { BOOK_CATEGORIES, BOOK_STATUSES } from "../utils/constants.js";

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

const isValidISBN = (isbn) => {
  if (typeof isbn !== "string") return false;

  // ISBN-10
  if (/^\d{9}[\dX]$/.test(isbn)) {
    const sum = [...isbn].reduce((total, char, index) => {
      const digit = char === "X" ? 10 : Number(char);

      return total + digit * (10 - index);
    }, 0);

    return sum % 11 === 0;
  }

  // ISBN-13
  if (/^\d{13}$/.test(isbn)) {
    const sum = [...isbn].reduce((total, char, index) => {
      const digit = Number(char);
      const weight = index % 2 === 0 ? 1 : 3;

      return total + digit * weight;
    }, 0);

    return sum % 10 === 0;
  }

  return false;
};

const validateSchema = yup.object({
  title: yup.string().required("Title is required").max(150),
  author: yup.string().required("Author is required").min(2).max(100).trim(),
  isbn: yup
    .string()
    .trim()
    .transform((value) => (value === "" ? null : value))
    .nullable()
    .test(
      "valid-isbn",
      "ISBN must be a valid ISBN-10 or ISBN-13.",
      (value) => !value || isValidISBN(value),
    ),
  category: yup
    .string()
    .trim()
    .required("Category is required")
    .oneOf(
      BOOK_CATEGORIES,
      `Category must be one of: ${BOOK_CATEGORIES.join(", ")}.`,
    ),
  publisher: yup.string().trim().nullable(),
  publishedYear: yup.number().required("Publish year is required"),
  pageCount: yup
    .number()
    .typeError("Page count must be a number.")
    .required("Page count is required"),
  status: yup
    .string()
    .trim()
    .nullable()
    .transform((value) => (value === "" ? null : value))
    .oneOf(
      BOOK_STATUSES,
      `Status must be one of: ${BOOK_STATUSES.join(", ")}.`,
    ),
  rating: yup.number().nullable().min(0).max(5),
  notes: yup.string().trim().nullable(),
});
// @desc    Get all books
// @route   GET /api/books
const getBooks = async (req, res) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: books.length,
      data: books,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get single book by ID
// @route   GET /api/books/:id
const getBookById = async (req, res) => {
  const { id } = req.params;

  if (!isValidId(id)) {
    return res.status(400).json({
      success: false,
      message: "Book ID is not valid.",
    });
  }

  try {
    const book = await Book.findById(id);

    res.status(200).json({
      success: true,
      data: book,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Create a new book
// @route   POST /api/books
const createBook = async (req, res) => {
  const {
    title,
    author,
    category,
    isbn,
    publisher,
    publishedYear,
    pageCount,
    status,
    rating,
    notes,
  } = req.body;

  try {
    const validatedData = await validateSchema.validate(
      {
        title,
        author,
        category,
        isbn,
        publisher,
        publishedYear,
        pageCount,
        status,
        rating,
        notes,
      },
      {
        abortEarly: false,
        stripUnknown: true,
      },
    );

    const book = await Book.create(validatedData);
    res.status(201).json({ success: true, data: book });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Update book by ID
// @route   PUT /api/books/:id
const updateBook = async (req, res) => {
  const { id } = req.params;

  if (!isValidId(id)) {
    return res.status(400).json({
      success: false,
      message: "Book ID is not valid.",
    });
  }

  try {
    const validatedData = await validateSchema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });

    const book = await Book.findByIdAndUpdate(id, validatedData, {
      returnDocument: "after",
      runValidators: true,
    });

    if (!book) {
      return res
        .status(404)
        .json({ success: false, message: "Book not found." });
    }

    res.status(200).json({
      success: true,
      data: book,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error });
  }
};

// @desc    Delete book by ID
// @route   DELETE /api/books/:id
const deleteBook = async (req, res) => {
  const { id } = req.params;

  if (!isValidId(id)) {
    return res.status(400).json({
      success: false,
      message: "Book ID is not valid.",
    });
  }

  try {
    const book = await Book.findByIdAndDelete(id);

    if (!book) {
      return res
        .status(404)
        .json({ success: false, message: "Book not found." });
    }

    res.status(200).json({ success: true, message: "Delete book is success." });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export default { getBooks, getBookById, createBook, updateBook, deleteBook };
