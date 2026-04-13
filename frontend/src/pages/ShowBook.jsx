import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import BackButton from "../components/BackButton";
import Spinner from "../components/Spinner";

const ShowBook = () => {
  const [book, setBook] = useState({});
  const [loading, setLoading] = useState(false);
  const { id } = useParams();

  useEffect(() => {
    setTimeout(() => {
      setLoading(true);
      axios
        .get(`http://localhost:5555/api/onebooks/${id}`)
        // http://localhost:5555/api/oneBooks/69c40639ba4c2f0c5987b07d
        .then((res) => {
          setBook(res.data);
          setLoading(false);
        })
        .catch((err) => {
          console.log(err);
          setLoading(false);
        });
    }, 0);
  }, [id]);

  return (
    <div className="fixed p-4 bg-bg-dark inset-0 text-ImpText">
      <BackButton />
      <h1 className="text-3xl text-MostImpText my-4">Show Book</h1>
      {loading ? (
        <Spinner />
      ) : (
        <div className="flex flex-col border-2 bg-bg border-borderCol rounded-xl w-fit p-4">
          <div className="my-4">
            <span className="text-xl mr-4 text-ImpText">Id -</span>
            <span>{book._id}</span>
          </div>
          <div className="my-4">
            <span className="text-xl mr-4 text-ImpText">Title -</span>
            <span>{book.title}</span>
          </div>
          <div className="my-4">
            <span className="text-xl mr-4 text-ImpText">Author -</span>
            <span>{book.author}</span>
          </div>
          <div className="my-4">
            <span className="text-xl mr-4 text-ImpText">Publish Year -</span>
            <span>{book.publishYear}</span>
          </div>
          <div className="my-4">
            <span className="text-xl mr-4 text-ImpText">Create Time -</span>
            <span>{new Date(book.createdAt).toString()}</span>
          </div>
          <div className="my-4">
            <span className="text-xl mr-4 text-ImpText">
              Last Update Time -
            </span>
            <span>{new Date(book.updatedAt).toString()}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShowBook;
