import React from "react";

const Table = ({ content }, child) => {
  //   console.log(child);
  return (
    <>
      <td className={`border border-slate-700 rounded-md text-center ${child}`}>
        {content}
      </td>
    </>
  );
};

export default Table;
