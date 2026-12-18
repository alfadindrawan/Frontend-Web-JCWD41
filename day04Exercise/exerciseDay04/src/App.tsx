import { useState, type FormEvent, type DragEvent } from "react";
import bitmapBg from "./assets/Bitmap.png";
import { Link } from "react-router";

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

type FilterType = "all" | "active" | "completed";

const INITIAL_TODOS: Todo[] = [
  { id: 1, text: "Mempelajari React Js", completed: true },
  { id: 2, text: "Sedekah tiap saat", completed: false },
  { id: 3, text: "Belajar ngoding 1 jam tiap hari", completed: false },
  { id: 4, text: "Membaca 1 jam tiap malam", completed: false },
  { id: 5, text: "Bangun pagi", completed: false },
];

export default function DropDown() {
  const [todos, setTodos] = useState<Todo[]>(INITIAL_TODOS);
  const [newTodo, setNewTodo] = useState("");
  const [filter, setFilter] = useState<FilterType>("all");
  const [darkMode, setDarkMode] = useState(false);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  const handleAddTodo = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = newTodo.trim();
    if (!trimmed) return;

    setTodos((prev) => [
      ...prev,
      { id: Date.now(), text: trimmed, completed: false },
    ]);
    setNewTodo("");
  };

  const toggleTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const deleteTodo = (id: number) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((todo) => !todo.completed));
  };

  const handleDragStart = (index: number) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (e: DragEvent<HTMLLIElement>) => {
    e.preventDefault();
  };

  const handleDrop = (dropIndex: number) => {
    if (draggedIndex === null || draggedIndex === dropIndex) return;
    const updated = [...todos];
    const [moved] = updated.splice(draggedIndex, 1);
    updated.splice(dropIndex, 0, moved);
    setTodos(updated);
    setDraggedIndex(null);
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  const itemsLeft = todos.filter((todo) => !todo.completed).length;

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        darkMode ? "bg-[#171823] text-[#cacde8]" : "bg-[#fafafa] text-[#494c6b]"
      }`}
    >
      {/* Hero Banner */}
      <div className="relative h-[240px] sm:h-[300px] w-full overflow-hidden">
        <img
          src={bitmapBg}
          alt="Mountain background"
          className="h-full w-full object-cover object-center"
        />
        <div
          className={`absolute inset-0 transition-colors duration-300 ${
            darkMode
              ? "bg-gradient-to-br from-[#3710bd]/70 via-[#5a32a3]/60 to-[#25273c]/80"
              : "bg-gradient-to-r from-[#5596ff]/40 via-[#ac2deb]/35 to-[#5596ff]/30"
          }`}
        />
      </div>

      {/* Main Container */}
      <main className="relative z-10 mx-auto -mt-[190px] sm:-mt-[225px] max-w-[540px] px-6 pb-14">
        {/* Header */}
        <header className="mb-8 flex items-center justify-between">
          <h1 className="text-[28px] sm:text-[40px] font-bold tracking-[0.38em] text-white select-none">
            ToDo
          </h1>
          <button
            type="button"
            onClick={() => setDarkMode((prev) => !prev)}
            aria-label={
              darkMode ? "Switch to light mode" : "Switch to dark mode"
            }
            className="cursor-pointer p-1 text-white transition-transform hover:scale-110"
          >
            {darkMode ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 sm:h-7 sm:w-7"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 18a6 6 0 1 1 0-12 6 6 0 0 1 0 12zm0-16a1 1 0 0 1 1 1v1a1 1 0 1 1-2 0V3a1 1 0 0 1 1-1zm0 18a1 1 0 0 1 1 1v1a1 1 0 1 1-2 0v-1a1 1 0 0 1 1-1zM4.22 5.64a1 1 0 0 1 1.42-1.42l.7.71a1 1 0 0 1-1.41 1.41l-.71-.7zm13.44 13.44a1 1 0 0 1 1.41-1.41l.71.7a1 1 0 1 1-1.42 1.42l-.7-.71zM2 12a1 1 0 0 1 1-1h1a1 1 0 1 1 0 2H3a1 1 0 0 1-1-1zm17 0a1 1 0 0 1 1-1h1a1 1 0 1 1 0 2h-1a1 1 0 0 1-1-1zM4.93 19.07a1 1 0 0 1 0-1.41l.71-.71a1 1 0 1 1 1.41 1.41l-.7.71a1 1 0 0 1-1.42 0zm12.73-12.73a1 1 0 0 1 0-1.41l.71-.71a1 1 0 1 1 1.41 1.41l-.7.71a1 1 0 0 1-1.42 0z" />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 sm:h-7 sm:w-7"
                viewBox="0 0 26 26"
                fill="currentColor"
              >
                <path d="M13 0c.81 0 1.603.074 2.373.216C10.593 1.199 7 5.43 7 10.5 7 16.299 11.701 21 17.5 21c2.996 0 5.7-1.255 7.613-3.268C23.22 22.572 18.51 26 13 26 5.82 26 0 20.18 0 13S5.82 0 13 0z" />
              </svg>
            )}
          </button>
        </header>

        {/* Create Todo Input */}
        <form
          onSubmit={handleAddTodo}
          className={`mb-5 flex items-center gap-4 rounded-md px-5 py-4 shadow-lg transition-colors duration-300 ${
            darkMode ? "bg-[#25273c]" : "bg-white"
          }`}
        >
          <span
            className={`h-6 w-6 shrink-0 rounded-full border ${
              darkMode ? "border-[#393a4b]" : "border-[#e3e4f1]"
            }`}
          />
          <input
            type="text"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            placeholder="Create a new todo..."
            className={`w-full bg-transparent text-sm sm:text-base outline-none ${
              darkMode
                ? "text-[#cacde8] placeholder:text-[#767992]"
                : "text-[#494c6b] placeholder:text-[#9495a5]"
            }`}
          />
        </form>

        {/* Todo List Card */}
        <section
          className={`overflow-hidden rounded-md shadow-xl transition-colors duration-300 ${
            darkMode ? "bg-[#25273c]" : "bg-white"
          }`}
        >
          <ul>
            {filteredTodos.map((todo) => {
              const originalIndex = todos.findIndex((t) => t.id === todo.id);
              return (
                <li
                  key={todo.id}
                  draggable
                  onDragStart={() => handleDragStart(originalIndex)}
                  onDragOver={handleDragOver}
                  onDrop={() => handleDrop(originalIndex)}
                  className={`group flex items-center justify-between gap-4 border-b px-5 py-4 transition-colors ${
                    darkMode ? "border-[#393a4b]" : "border-[#e3e4f1]"
                  }`}
                >
                  <div className="flex flex-1 items-center gap-4">
                    <button
                      type="button"
                      onClick={() => toggleTodo(todo.id)}
                      aria-label={`Mark "${todo.text}" as ${
                        todo.completed ? "incomplete" : "complete"
                      }`}
                      className={`flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-all ${
                        todo.completed
                          ? "border-transparent bg-gradient-to-br from-[#55ddff] to-[#c058f3]"
                          : darkMode
                            ? "border-[#393a4b] hover:border-[#c058f3]"
                            : "border-[#e3e4f1] hover:border-[#c058f3]"
                      }`}
                    >
                      {todo.completed && (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-3 w-3 text-white"
                          viewBox="0 0 11 9"
                          fill="none"
                        >
                          <path
                            stroke="currentColor"
                            strokeWidth="2"
                            d="M1 4.304L3.696 7l6-6"
                          />
                        </svg>
                      )}
                    </button>

                    <span
                      onClick={() => toggleTodo(todo.id)}
                      className={`cursor-pointer text-sm sm:text-base transition-colors select-none ${
                        todo.completed
                          ? darkMode
                            ? "text-[#4d5067] line-through"
                            : "text-[#d1d2da] line-through"
                          : darkMode
                            ? "text-[#cacde8]"
                            : "text-[#494c6b]"
                      }`}
                    >
                      {todo.text}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => deleteTodo(todo.id)}
                    aria-label={`Delete "${todo.text}"`}
                    className="cursor-pointer text-lg leading-none text-[#9495a5] opacity-0 transition-opacity hover:text-[#494c6b] group-hover:opacity-100 sm:opacity-0"
                  >
                    ×
                  </button>
                </li>
              );
            })}

            {filteredTodos.length === 0 && (
              <li
                className={`border-b px-5 py-6 text-center text-sm ${
                  darkMode
                    ? "border-[#393a4b] text-[#5c5f7f]"
                    : "border-[#e3e4f1] text-[#9495a5]"
                }`}
              >
                No todos to show
              </li>
            )}
          </ul>

          {/* Footer Controls */}
          <div
            className={`flex items-center justify-between px-5 py-4 text-xs sm:text-sm ${
              darkMode ? "text-[#5c5f7f]" : "text-[#9495a5]"
            }`}
          >
            <span>{itemsLeft} items left</span>

            {/* Filter Buttons (Desktop) */}
            <div className="hidden sm:flex items-center gap-4 font-bold">
              {(["all", "active", "completed"] as FilterType[]).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  className={`cursor-pointer capitalize transition-colors ${
                    filter === item
                      ? "text-[#3a7cfd]"
                      : darkMode
                        ? "hover:text-[#e3e4f1]"
                        : "hover:text-[#494c6b]"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={clearCompleted}
              className={`cursor-pointer transition-colors ${
                darkMode ? "hover:text-[#e3e4f1]" : "hover:text-[#494c6b]"
              }`}
            >
              Clear Completed
            </button>
          </div>
        </section>

        {/* Mobile Filter Dropdown */}
        <div
          className={`mt-4 flex items-center justify-center rounded-md px-5 py-3 shadow-lg sm:hidden ${
            darkMode ? "bg-[#25273c]" : "bg-white"
          }`}
        >
          <div className="flex items-center gap-5 text-sm font-bold">
            {(["all", "active", "completed"] as FilterType[]).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={`cursor-pointer capitalize transition-colors ${
                  filter === item
                    ? "text-[#3a7cfd]"
                    : darkMode
                      ? "text-[#5c5f7f] hover:text-[#e3e4f1]"
                      : "text-[#9495a5] hover:text-[#494c6b]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Bottom Hint */}
        <p
          className={`mt-10 text-center text-xs sm:text-sm ${
            darkMode ? "text-[#5c5f7f]" : "text-[#9495a5]"
          }`}
        >
          Drag and drop to reorder list
        </p>
        <div>
          <Link to="/" className="flex justify-center m-5">
            <button className="btn text-white bg-blue-800 hover:bg-green-800">Home Page</button>
          </Link>
        </div>
      </main>
    </div>
  );
}
