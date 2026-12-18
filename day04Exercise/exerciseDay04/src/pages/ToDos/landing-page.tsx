import { useRef, useState } from "react";
import "./landing-page.css";
import { FaMoon } from "react-icons/fa";
import { toast, ToastContainer } from "react-toastify";
import { Link } from "react-router";
// import Button from "../../components/button";
// import { Link } from "react-router";
// import ToDo from '../App.tsx'
// import Bitmap from "../assets/Bitmap.png";

export default function ToDo() {
  interface ToDos {
    todo: string;
    location: string;
    date: string;
  }
  const inputTodo = useRef<HTMLInputElement>(null);
  const inputLocation = useRef<HTMLInputElement>(null);
  const inputDate = useRef<HTMLInputElement>(null);
  const [todos, setTodos] = useState<ToDos[]>([]);
  // const [locations, setLocation] = useState<ToDos[]>([]);

  const handleAddTodo = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const todo = inputTodo?.current?.value.trim() ?? "";
    const location = inputLocation?.current?.value.trim() ?? "";
    const date = inputDate?.current?.value ?? "";

    // const isDuplicate = todos.some(
    //   (item) =>
    //     item.todo.toLowerCase() === todo.toLowerCase() &&
    //     item.location.toLowerCase() === location.toLowerCase() &&
    //     item.date === date
    // );

    let isDuplicate = false;
    todos?.forEach((item) => {
      if (item?.todo === todo && item?.date === date) isDuplicate = true;
    });

    if (isDuplicate) {
      toast.error("ToDo Sudah Terbuat");
      return;
    }

    setTodos((prev) => [...prev, { todo, location, date }]);
  };
  return (
    <>
      <div className="absolute z-1 w-full">
        <div className="navbar bg-base-100 shadow-sm pr-17">
          <div className="flex-1">
            <h1 className="text-2xl">My Page</h1>
          </div>
          <div className="flex-none">
            <ul className="menu menu-horizontal px-1">
              <li>
                <Link to="/ToDo">Home Page</Link>
              </li>
              <li>
                <details>
                  <summary>Program</summary>
                  <ul className="bg-base-100 rounded-t-none p-2">
                    <li>
                      <Link to="/useRef">useRef Program</Link>
                    </li>
                    <li>
                      <Link to="/useState">useState Program</Link>
                    </li>
                    <li>
                      <Link to="/ToDo">ToDo Program</Link>
                    </li>
                  </ul>
                </details>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <ToastContainer />
      {/* {console.log(todos)} */}

      <div className="relative z-0">
        {/* Header Image */}
        <div className="bg-[url(images/Bitmap.png)] h-50 bg-center">
          <div className="bg-linear-to-t from-[#5596FF] to-[#AC2DEB] h-50 opacity-50"></div>
        </div>
        <div className="absolute top-12 px-6 w-full">
          {/* Header Title */}
          <div className="flex items-center justify-between pt-5">
            <h1 className="text-[40px] tracking-widest text-white font-bold">
              TODO
            </h1>
            <FaMoon className="text-4xl text-white" />
          </div>
          {/* Todo Input */}
          <div className="card w-81.75 bg-base-100 card-xs shadow-sm mt-10">
            <form
              onSubmit={handleAddTodo}
              className="py-3.5 px-5 flex flex-col items-center gap-5"
            >
              {/* <input
                type="radio"
                name="radio-3"
                className="radio radio-neutral"
              /> */}
              <input
                ref={inputTodo}
                type="text"
                className="border-0 border-b-2 border-gray-300 focus:border-gray-300 focus:outline-none w-full"
                placeholder="Tulis Kegiatan"
                list="browsers"
              />
              <input
                ref={inputLocation}
                type="text"
                className="border-0 border-b-2 border-gray-300 focus:border-gray-300 focus:outline-none w-full"
                placeholder="Tulis Lokasi"
                list="browsers"
              />
              <input
                ref={inputDate}
                type="date"
                className="input border-0 border-b-2 border-gray-300 focus:border-gray-300 focus:outline-none w-full text-[12px]"
              />

              <button className="btn bg-green-700 text-white hover:bg-red-700 w-full">
                Add Todo
              </button>
            </form>
          </div>

          {/* Todo List */}
          <div className="card w-81.75 bg-base-100 card-xs shadow-sm mt-10">
            {todos?.map((todo, index) => {
              return (
                <div
                  key={index}
                  className="p-6 flex items-center gap-6 border-b-2 border-gray-100"
                >
                  <input
                    type="radio"
                    name="radio-3"
                    className="radio radio-neutral"
                  />
                  <div>
                    <p className="font-bold">{todo?.todo}</p>
                    <span className="font-bold"> {todo?.location}</span>
                    <div className="font-light text-[14px] pt-2">{todo?.date}</div>
                  </div>
                </div>
              );
            })}

            {/* Filter Section */}
            <div className="px-6 py-5 flex items-center text-[12px] justify-between text-gray-500">
              <p>5 Items Left</p>
              <span>Clear Completed</span>
            </div>
          </div>
          <div className="card w-81.75 bg-base-100 card-xs shadow-sm mt-10">
            <div className="flex justify-around text-[12px] text-gray-500 py-3.75 px-20">
              <span>All</span>
              <span>Comspanleted</span>
              <span>Active</span>
            </div>
          </div>
        </div>
      </div>

      {/* 
      <div className="mt-10">
        <form className="flex justify-center mt-10">
          <input type="text" name="task" placeholder="Tulis tugas baru..." />

          <select name="category" defaultValue="Pekerjaan">
            <option value="Pekerjaan">Pekerjaan</option>
            <option value="Belajar">Belajar</option>
            <option value="Pribadi">Pribadi</option>
          </select>

          <button type="submit">Tambah</button>
        </form>

        <div className="flex justify-center">
          <Link to="/ToDo" className=" m-5 text-[25p]">
            <button className="btn text-red-700 hover:bg-blue-950 hover:text-white">
              Another Page
            </button>
          </Link>

          <Link to="/useState" className=" m-5 text-[25p]">
            <button className="btn text-blue-700 hover:bg-yellow-400 hover:text-black">
              useState Program
            </button>
          </Link>

          <Link to="/useRef" className=" m-5 text-[25p]">
            <button className="btn text-green-700 hover:bg-red-950 hover:text-white">
              refState Program
            </button>
          </Link>
        </div>

        <Button
          backgroundColor="bg-yellow-500"
          fontSize="text-4xl"
          text="SignIn"
        />
      </div> */}
    </>
  );
}
