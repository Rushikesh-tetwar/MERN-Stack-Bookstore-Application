import React, { useState } from "react";
import axios from "axios";
import BackButton from "../components/BackButton";
import Spinner from "../components/Spinner";
import { useNavigate } from "react-router-dom";

const CreateBook = () => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [publishYear, setPublishYear] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSaveBook = () => {
    const data = {
      title,
      author,
      publishYear,
    };
    setLoading(true);
    axios
      .post("http://localhost:5555/api/addBook", data)
      .then(() => {
        setLoading(false);
        navigate("/");
      })
      .catch((err) => {
        setLoading(false);
        alert("An error happend. Please check console");
        console.log("ERROR: ", err);
      });
  };

  return (
    <div className="fixed p-4 inset-0  bg-bg-dark text-ImpText">
      <BackButton />
      <h1 className="text-3xl my-4 text-MostImpText">Create Book</h1>
      {loading ? <Spinner /> : ""}
      <div className="flex flex-col border-2 bg-bg border-borderCol rounded-xl w-150 p-4 mx-auto">
        <div className="my-4">
          <label className="text-xl mr-4 text-ImpText">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border-2 bg-bg border-borderCol rounded-2xl px-4 py-2 w-full"
          ></input>
          <label className="text-xl mr-4 text-ImpText">Author</label>
          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            className="border-2 bg-bg border-borderCol rounded-2xl px-4 py-2 w-full"
          ></input>
          <label className="text-xl mr-4 text-ImpText">Publish Year</label>
          <input
            type="text"
            value={publishYear}
            onChange={(e) => setPublishYear(e.target.value)}
            className="border-2 bg-bg border-borderCol rounded-2xl px-4 py-2 w-full"
          ></input>
        </div>
        <button
          className="p-2 text-xl text-MostImpText bg-bg-light hover:bg-bg-light border-2 border-borderCol rounded-2xl m-8 "
          onClick={handleSaveBook}
        >
          save
        </button>
      </div>
    </div>
  );
};

export default CreateBook;
