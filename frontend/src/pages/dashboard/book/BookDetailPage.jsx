import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router";
import { Card } from "flowbite-react";
import bookService from "../../../services/bookService";
import coverFallback from "@/assets/images/single-image.jpg";

export default function BookDetailPage() {
  const [book, setBook] = useState([]);
  const loader = useRef(false);
  const params = useParams();

  useEffect(() => {
    async function getBook(id) {
      const response = await bookService.getBook(id);
      setBook(response.data);
      loader.current = true;
    }

    if (loader.current == false && params.id != null) {
      getBook(params.id);
    }

    return () => {
      console.log("BookDetailPage component has unmounted.");
    };
  }, [book, params]);

  return (
    <div>
      <div className="mb-4">
        <h2 className="font-semibold text-lg">Book Details</h2>
      </div>

      <Card className="min-w-full p-2" imgSrc={coverFallback} horizontal>
        <h5 className="text-xl font-bold tracking-tight text-brand-dark dark:text-white">
          {book.title}
        </h5>
        <p className="text-brand-primary">{book.author}</p>
        <p className="font-normal text-gray-700 dark:text-gray-400">
          Here are the biggest enterprise technology acquisitions of 2021 so
          far, in reverse chronological order.
        </p>
      </Card>
    </div>
  );
}
