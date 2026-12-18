import { useState } from "react";
import { Link } from "react-router";

export default function StatePage() {
  const [counter, setCounter] = useState<number>(0);

  const addCounter = () => {
    setCounter((prev) => prev + 1);
  };
  const minCounter = () => {
    setCounter((prev) => prev - 1);
  };

  return (
    <>
      <div className="flex justify-center items-center gap-3 mt-5">
        
        <button
          className="btn bg-green-500 text-white"
          onClick={addCounter}
        >
          Tambah
        </button>
        <button
          className="btn bg-red-500 text-white"
          onClick={minCounter}
        >
          Kurang
        </button>
      </div>
      <h1 className="text-4xl font-bold flex justify-center mt-5">{counter}</h1>

      <div>
        <Link to="/" className="flex justify-center m-5">
          <button className="btn text-green-700 hover:bg-blue-600 hover:text-white">
            Home Page
          </button>
        </Link>
      </div>
    </>
  );
}
