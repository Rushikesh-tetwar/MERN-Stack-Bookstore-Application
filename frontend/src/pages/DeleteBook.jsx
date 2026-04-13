import React, { useState } from "react";
import axios from "axios";
import BackButton from "../components/BackButton";
import { useParams, useNavigate } from "react-router-dom";
import Spinner from "../components/Spinner";

//delete(`http://localhost:5555/api/oneBookDelete/${id}`)
const DeleteBook = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleDeleteBook = () => {
    setLoading(true);
    axios
      .delete(`http://localhost:5555/api/oneBookDelete/${id}`)
      .then((res) => {
        setLoading(false);
        console.log(res);
        navigate("/");
      })
      .catch((err) => {
        console.log(err);
        setLoading(err);
      });
  };

  return (
    <div className="fixed bg-bg-dark inset-0 p-4 text-ImpText">
      <BackButton />
      <h1 className="text-3xl my-4 text-MostImpText">Delete Book</h1>
      {loading ? (
        <Spinner />
      ) : (
        <div className="flex flex-col justify-center items-center w-150 mx-auto p-4">
          <div className="flex flex-col justify-center items-center bg-bg border-borderCol border-2 rounded-xl p-4 w-150 mx-auto">
            <h1 className="text-4xl font-medium text-ImpText text-center py-2 justify-center">
              Are you sure you want to delete this book?
            </h1>
            <button
              className="p-2 text-xl text-MostImpText bg-red-900 hover:bg-red-600 border-2 border-borderCol rounded-2xl w-full m-8 "
              onClick={handleDeleteBook}
            >
              Delete
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DeleteBook;
