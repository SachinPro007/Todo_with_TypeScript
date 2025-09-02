// import React from "react";
import { useTodos, type Todo } from "../store/todosStore";

interface TodoProps {
  todo: Todo
}

function TodoTask({ todo } : TodoProps) {
  const { toggleStatus, deleteTodo } = useTodos();
  return (
    <div
      className={`flex items-center justify-between p-3 rounded-lg transition-all duration-300 transform
        ${
          todo.completed
            ? "bg-gray-200 line-through text-gray-500"
            : "bg-gray-200 text-gray-800"
        }`}
    >
      <span className="flex-grow break-words pr-2">{todo.task}</span>
      <div className="flex items-center space-x-2">
        <button
          onClick={() => toggleStatus(todo.id)}
          className={`p-1 rounded-full transition-all duration-200
          ${
            todo.completed
              ? "text-green-500"
              : "text-gray-500 hover:text-green-500"
          }`}
        >
          <CheckCircle />
        </button>
        <button
          onClick={() => deleteTodo(todo.id)}
          className="p-1 rounded-full text-gray-500 hover:text-red-500 transition-colors duration-200"
        >
          <Trash />
        </button>
      </div>
    </div>
  );
}

export default TodoTask;

const CheckCircle = () => (
  <svg
    className="h-6 w-6"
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
    <path d="M22 11.08V12a10 10 0 1 1-5.93-8.64" />
    <path d="m9 11 3 3L22 4" />
  </svg>
);

const Trash = () => (
  <svg
    className="h-6 w-6"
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
    <path d="M3 6h18" />
    <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
    <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
  </svg>
);
