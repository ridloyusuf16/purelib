import { useEffect, useState, useRef } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeadCell,
  TableRow,
  Button,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "flowbite-react";
import { Link } from "react-router";
import { HiOutlinePlus } from "react-icons/hi";
import bookService from "@/services/bookService";

const BookListPage = () => {
  const [books, setBooks] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [openModal, setOpenModal] = useState(false);

  const deleteId = useRef();

  const onDelete = async (id) => {
    setOpenModal(false);
    // const response = await bookService.deleteBook(id);

    // if (response.success == true) {
    //   await fetchBooks();
    // }
    try {
      await bookService.deleteBook(id);

      setBooks((prevBooks) => prevBooks.filter((book) => book.id !== id));
    } catch (error) {
      console.error("Gagal menghapus buku:", error);
    }
  };

  const confirmDelete = (id) => {
    setOpenModal(true);
    deleteId.current = id;
  };

  const fetchBooks = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await bookService.getBooks();
      setBooks(response.data);
    } catch (error) {
      setError(error.message || "Get books data is failed.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);
  return (
    <div className="overflow-x-auto">
      <div className="flex flex-row justify-between align-middle mb-4">
        <h2 className="font-semibold text-lg">Book List</h2>
        <Button
          as={Link}
          to="/dashboard/books/create"
          className="bg-brand-primary hover:bg-brand-secondary"
        >
          <HiOutlinePlus className="mr-2 h-5 w-5" />
          Add book
        </Button>
      </div>
      {isLoading ? (
        <div>Loading ...</div>
      ) : (
        <Table>
          <TableHead>
            <TableRow>
              <TableHeadCell>No.</TableHeadCell>
              <TableHeadCell>Title</TableHeadCell>
              <TableHeadCell>Author</TableHeadCell>
              <TableHeadCell className="hidden">Category</TableHeadCell>
              <TableHeadCell>Action</TableHeadCell>
            </TableRow>
          </TableHead>
          <TableBody className="divide-y">
            {books.map((item, index) => (
              <TableRow
                key={item._id}
                className="bg-white border-brand-light dark:border-gray-700 dark:bg-gray-800"
              >
                <TableCell className="font-medium text-center text-slate-600 dark:text-white">
                  {index + 1}
                </TableCell>
                <TableCell className="font-medium text-brand-dark dark:text-white">
                  {item.title}
                </TableCell>
                <TableCell className="text-slate-600">{item.author}</TableCell>
                <TableCell className="hidden whitespace-nowrap text-slate-600">
                  {item.category}
                </TableCell>
                <TableCell className="flex gap-2">
                  <Link
                    to={{
                      pathname: `/dashboard/books/${item._id}`,
                    }}
                    className="font-medium text-brand-primary hover:underline dark:text-primary-500"
                  >
                    Detail
                  </Link>
                  <button
                    className="font-medium text-brand-primary hover:underline cursor-pointer dark:text-primary-500"
                    onClick={() => confirmDelete(item._id)}
                  >
                    Delete
                  </button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}

      <Modal show={openModal} onClose={() => setOpenModal(false)}>
        <ModalHeader>Confirm Delete Data</ModalHeader>
        <ModalBody>
          <div className="space-y-6">
            <p className="text-base leading-relaxed text-gray-500 dark:text-gray-400">
              Anda yakin ingin menghapus data ini?
            </p>
          </div>
        </ModalBody>
        <ModalFooter>
          <Button color="red" onClick={() => onDelete(deleteId.current)}>
            Yes
          </Button>
          <Button color="alternative" onClick={() => setOpenModal(false)}>
            Decline
          </Button>
        </ModalFooter>
      </Modal>
    </div>
  );
};

export default BookListPage;
