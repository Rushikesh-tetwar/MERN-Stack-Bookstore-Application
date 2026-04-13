import React, { useState } from "react";
import { PiBookOpenTextLight } from "react-icons/pi";
import { Link } from "react-router-dom";
import { BiShow, BiUserCircle } from "react-icons/bi";
import { AiOutlineEdit } from "react-icons/ai";
import { BsInfoCircle } from "react-icons/bs";
import { MdOutlineDelete } from "react-icons/md";
import BookModal from "./BookModal";

const BookSingleCard = ({ book }) => {
  const [showModal, setShowModal] = useState(false);
  return (
    <div
      key={book._id}
      className="border-2 bg-gray-900 border-gray-900 hover:border-b-gray-900 hover:border-r-gray-900 rounded-lg px-4 py-2 m-4 relative hover:shadow-premium"
    >
      <h2 className="absolute top-1 right-2 px-4 py-1 bg-gray-800 text-gray-400 rounded-lg">
        {book.publishYear}
      </h2>
      <h4 className="my-2 text-gray-300">{book._id}</h4>
      <div className="flex justify-start items-center gap-x-2">
        <PiBookOpenTextLight className="text-cyan-400 text-2xl" />
        <h2 className="my-1 text-gray-300">{book.title}</h2>
      </div>
      <div className="flex justify-start items-center gap-x-2">
        <BiUserCircle className="text-cyan-400 text-2xl" />
        <h2 className="my-1 text-gray-300">{book.author}</h2>
      </div>
      <div className="flex justify-between items-center gap-x-2 p-4 mt-4">
        <BiShow
          className="text-3xl bg-gray-800 hover:border-gray-700 text-blue-700 hover:text-blue-400 cursor-pointer p-1 rounded-md"
          onClick={() => setShowModal(true)}
        />
        <Link to={`/books/details/${book._id}`}>
          <BsInfoCircle className="text-3xl bg-gray-800 hover:border-gray-700 text-green-700 hover:text-green-400 p-1 rounded-md" />
        </Link>
        <Link to={`/books/edit/${book._id}`}>
          <AiOutlineEdit className="text-3xl bg-gray-800 hover:border-gray-700 text-yellow-700 hover:text-yellow-400 p-1 rounded-md" />
        </Link>
        <Link to={`/books/delete/${book._id}`}>
          <MdOutlineDelete className="text-3xl bg-gray-800 hover:border-gray-700  text-red-700 hover:text-red-400 p-1 rounded-md" />
        </Link>
      </div>
      {showModal && (
        <BookModal book={book} onClose={() => setShowModal(false)} />
      )}
    </div>
  );
};

export default BookSingleCard;
