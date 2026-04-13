import express from "express";
import { Book } from "../models/books.model.js";

//books creating req handler
export const addBook = async (req, res) => {
  try {
    const { title, author, publishYear } = req.body;

    console.log(title, author, publishYear);

    if (!title || !author || !publishYear) {
      return res.status(400).send({
        message: "Send all required fields: title, author, publishYear",
      });
    }

    const book = await Book.create({
      title: title,
      author: author,
      publishYear: publishYear,
    });
    return res.status(201).send(book);
  } catch (err) {
    console.log(err.message);
    res.status(500).send({ message: err.message });
  }
};

//books displaying request handler
export const displayBook = async (req, res) => {
  try {
    const books = await Book.find();
    return res.status(200).json({
      count: books.length,
      data: books,
    });
  } catch (err) {
    console.log(err.message);
    res.status(500).send({ message: err.message });
  }
};

//one book displaying request handler
export const displayOneBook = async (req, res) => {
  try {
    const { id } = req.params;

    const book = await Book.findById(id);

    return res.status(200).json(book);
  } catch (err) {
    console.log("ERROR ", message.err);
    res.status(500).send({ message: err.message });
  }
};

//book update request handler
export const updateOneBook = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, author, publishYear } = req.body;
    console.log(title, author, publishYear);

    if (!title || !author || !publishYear) {
      return res.status(400).send({
        message: "Send all required fields: title, author, publishYear",
      });
    }

    const book = await Book.findByIdAndUpdate(id, {
      title,
      author,
      publishYear,
    });

    if (!book) {
      return res.status(404).send({ message: "Book not found" });
    }
    return res.status(200).json(book);
  } catch (err) {
    console.log(err.message);
    res.status(500).send({ message: err.message });
  }
};

//book delete request handler
export const deleteBook = async (req, res) => {
  try {
    const { id } = req.params;
    const book = await Book.findByIdAndDelete(id);

    if (!book) {
      return res.status(404).send({ message: "Book not found" });
    }

    return res.status(200).json({ message: "Book deleted successfully" });
  } catch (err) {
    console.log("ERROR : ", err.message);
    res.status(500).send({ message: err.message });
  }
};
