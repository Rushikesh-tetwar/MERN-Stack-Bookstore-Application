import { AiOutlineClose } from "react-icons/ai";
import { PiBookOpenTextLight } from "react-icons/pi";
import { BiUserCircle } from "react-icons/bi";

const BookModal = ({ book, onClose }) => {
  return (
    <div
      className="fixed bg-bg-dark bg-opacity-60 inset-0 z-50 flex justify-center items-center"
      onClick={onClose}
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="w-150 max-w-full h-100 bg-bg rounded-xl p-4 flex flex-col relative  border-2 border-borderCol border-linear-to-t from-bg-light to-bg-dark "
      >
        <AiOutlineClose
          className="absolute top-6 right-6  text-2xl text-red-500 bg-gray-800  rounded
          cursor-pointer"
          onClick={onClose}
        />
        <h2 className="w-fit px-4 py-1 bg-gray-800 text-gray-400 rounded-lg">
          {book.publishYear}
        </h2>
        <h4 className="my-2 text-ImpText">{book._id}</h4>
        <div className="flex justify-start items-center gap-x-2">
          <PiBookOpenTextLight className="text-cyan-400 text-2xl" />
          <h2 className="my-1 text-ImpText">{book.title}</h2>
        </div>
        <div className="flex justify-start items-center gap-x-2">
          <BiUserCircle className="text-cyan-400 text-2xl" />
          <h2 className="my-1 text-ImpText">{book.author}</h2>
        </div>
        <p className="mt-4 text-ImpText">Anything you want to show</p>
        <p className="my-2 text-ImpText">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas fuga
          tempore quod consequatur nobis eum consequuntur accusantium voluptatum
          officiis. Est animi doloribus accusamus delectus et quibusdam, quaerat
          nesciunt suscipit corporis iusto quam minus dolor nihil laboriosam
          architecto! Consequatur, dolore nobis! Lorem ipsum dolor sit amet
          consectetur adipisicing elit. Magnam tenetur, quidem enim fugiat eos
          dicta optio dolorum minima voluptatum adipisci?
        </p>
      </div>
    </div>
  );
};

export default BookModal;
