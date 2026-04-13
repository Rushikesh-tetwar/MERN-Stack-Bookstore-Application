import React, { useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import BackButton from "../components/BackButton";
import Spinner from "../components/Spinner";

const EditBook = () => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [publishYear, setPublishYear] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();

  const handleEditBook = () => {
    const book = { title, author, publishYear };
    setLoading(true);
    axios
      .post(`http://localhost:5555/api/oneBookUpdate/${id}`, book)
      .then((res) => {
        setTitle(res.data.title);
        setAuthor(res.data.author);
        setPublishYear(res.data.publishYear);
        setLoading(false);
        navigate("/");
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  };

  return (
    <div className="fixed bg-bg-dark inset-0 p-4 text-ImpText">
      <BackButton />
      <h1 className="text-3xl my-4">Update Book</h1>
      {loading ? (
        <Spinner />
      ) : (
        <div className="flex flex-col border-2 border-borderCol rounded-xl w-150 p-4 mx-auto">
          <div className="my-4">
            <label className="text-xl mr-4 text-ImpText">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="border-2 border-borderCol px-4 py-2 w-full"
            ></input>
            <label className="text-xl mr-4 text-ImpText">Author</label>
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="border-2 border-borderCol px-4 py-2 w-full"
            ></input>
            <label className="text-xl mr-4 text-ImpText">Publish Year</label>
            <input
              type="text"
              value={publishYear}
              onChange={(e) => setPublishYear(e.target.value)}
              className="border-2 border-borderCol px-4 py-2 w-full"
            ></input>
          </div>
          <button
            className="p-2 text-xl text-MostImpText bg-yellow-900 hover:bg-yellow-600 border-2 border-borderCol rounded-2xl m-8 "
            onClick={handleEditBook}
          >
            Submit
          </button>
        </div>
      )}
    </div>
  );
};

export default EditBook;
