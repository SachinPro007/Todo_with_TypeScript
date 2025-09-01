// set todos in local storage.......

import type { Todo } from "../store/todosStore"

export const setTodosInLocal = (todos: Todo[]) => {
  localStorage.setItem("todos", JSON.stringify(todos))
}



// get todos from local storage

export const getTodosFromLocal = () => {
  const allTodos = localStorage.getItem("todos")
  return allTodos ? JSON.parse(allTodos) : []
}