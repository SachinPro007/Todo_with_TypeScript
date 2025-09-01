import { useState, type FormEvent } from "react";
import { useTodos } from "../store/todosStore";

function AddTodo() {
  let [todo, setTodo] = useState("");
  const { handleAddTodo } = useTodos();

  function handleFormSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    handleAddTodo(todo);
    setTodo("");
  }

  // <form onSubmit={handleFormSubmit}>
  //   <input
  //     type="text"
  //     name="todo"
  //     required
  //     value={todo}
  //     onChange={(e) => setTodo(e.target.value)}
  //   />
  //   <button type="submit">Add Todo</button>
  // </form>;

  return (
    <form
      onSubmit={handleFormSubmit}
      className="flex w-full max-w-md bg-white rounded-xl shadow-xl overflow-hidden p-2"
    >
      <input
        type="text"
        value={todo}
        required
        onChange={(e) => setTodo(e.target.value)}
        placeholder="Add a new task..."
        className="flex-grow bg-gray-200 text-gray-800 p-3 rounded-lg mr-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
      />
      <button
        type="submit"
        className="bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition-all duration-200 flex items-center justify-center"
      >
        <svg
          className="h-5 w-5"
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 12h14" />
          <path d="M12 5v14" />
        </svg>
      </button>
    </form>
  );
}

export default AddTodo;
