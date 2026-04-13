import React from "react";
import { Link } from "react-router-dom";
import { AiOutlineEdit } from "react-icons/ai";
import { BsInfoCircle } from "react-icons/bs";
import { MdOutlineDelete } from "react-icons/md";
import Table from "./Table";

const BooksTable = ({ books }) => {
  const tableStyle = "bg-bg border border-slate-600 rounded-md ";

  return (
    <table className="w-full border-separate border-spacing-2">
      <thead>
        <tr className="text-gray-100">
          <th className={tableStyle}>No</th>
          <th className={tableStyle}>Title</th>
          <th className={tableStyle + "max-md:hidden"}>Author</th>
          <th className={tableStyle + "max-md:hidden"}>Publish Year</th>
          <th className={tableStyle}>Operations</th>
        </tr>
      </thead>
      <tbody>
        {books.map((book, index) => (
          <tr key={book._id} className="h-8">
            <Table content={index + 1} />
            <Table content={book.title} />
            <Table content={book.author}>{"max-md:hidden"}</Table>
            <Table content={book.publishYear} />
            <td className="border border-slate-700 rounded-md text-center">
              <div className="flex justify-center gap-x-4 ">
                <Link to={`/books/details/${book._id}`}>
                  <BsInfoCircle className="text-2xl text-green-700 hover:text-green-400 " />
                </Link>
                <Link to={`/books/edit/${book._id}`}>
                  <AiOutlineEdit className="text-2xl text-yellow-700 hover:text-yellow-400" />
                </Link>
                <Link to={`/books/delete/${book._id}`}>
                  <MdOutlineDelete className="text-2xl text-red-700 hover:text-red-400" />
                </Link>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default BooksTable;
