import React, { useState, useEffect } from "react";
import Spinner from "../components/Spinner";
import axios from "axios";
import { Link } from "react-router-dom";
import { MdOutlineAddBox } from "react-icons/md";
import BooksCard from "../components/BooksCard";
import BooksTable from "../components/BooksTable";

const Home = ({ showType, setShowType }) => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  // const [showType, setShowType] = useState("table");
  // const color = `${showType == table ? "bg-gray-800" : "bg-bg"}`;

  useEffect(() => {
    setTimeout(() => {
      setLoading(true);
      axios
        .get("http://localhost:5555/api/books")
        .then((res) => {
          setBooks(res.data.data);
          setLoading(false);
        })
        .catch((err) => {
          console.log(err);
          setLoading(false);
        });
    }, 0);
  }, []);

  return (
    <div className="fixed  bg-bg-dark inset-0  p-4 text-ImpText overflow-auto font-sentient ">
      <div className="flex  justify-center items-center gap-x-4">
        <button
          className={`${
            showType == "table" ? "bg-gray-800" : "bg-bg"
          } border-borderCol hover:bg-gray-800  px-4 py-1 rounded-lg`}
          onClick={() => setShowType("table")}
        >
          Table
        </button>
        <button
          className={`${
            showType == "card" ? "bg-gray-800" : "bg-bg"
          } border-borderCol hover:bg-gray-800  px-4 py-1 rounded-lg`}
          onClick={() => setShowType("card")}
        >
          Card
        </button>
      </div>
      <div className="flex justify-between items-center">
        <h1 className="text-3xl my-8 text-gray-50">Books List</h1>
        <Link to="/books/create">
          <MdOutlineAddBox className="mr-5 rounded-md bg-bg border-borderCol hover:bg-gray-800 text-4xl" />
        </Link>
      </div>
      {loading ? (
        <Spinner />
      ) : showType === "table" ? (
        <BooksTable books={books} />
      ) : (
        <BooksCard books={books} />
      )}
    </div>
  );
};

export default Home;
