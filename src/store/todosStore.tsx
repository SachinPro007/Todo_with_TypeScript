import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { getTodosFromLocal, setTodosInLocal } from "../localStorage/localStorage";

const todosContext = createContext<TodosContext | null>(null);

interface TodosProviderProp {
  children: ReactNode;
}

export interface Todo {
  id: number;
  task: string;
  completed: boolean;
  createdAt: Date;
}

interface TodosContext {
  activeTab: string;
  handleTab: (tab: string) => void
  todos: Todo[];
  handleAddTodo: (task: string) => void;
  toggleStatus: (id: number) => void;
  deleteTodo: (id: number) => void
}

export const TodosProvider = ({ children }: TodosProviderProp) => {
  const [todos, setTodos] = useState<Todo[]>(getTodosFromLocal() || []);
  const [activeTab, setActiveTab] = useState("All")
  const handleTab = (tab: string) => {
    setActiveTab(tab)
  }
  
  useEffect(() => {
    setTodosInLocal(todos)
  }, [todos])

  const handleAddTodo = (task: string): void => {
    let newTodo: Todo = {
      id: Math.random(),
      task: task,
      completed: false,
      createdAt: new Date(),
    };
    setTodos((todos) => [newTodo, ...todos]);
  };

  const toggleStatus = (id: number): void => {
    let updatedTodos = todos.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    setTodos(updatedTodos);
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(task => task.id !== id))
  }

  return (
    <todosContext.Provider value={{ todos, handleAddTodo, toggleStatus, deleteTodo, activeTab, handleTab }}>
      {children}
    </todosContext.Provider>
  );
};

export function useTodos() {
  const context = useContext(todosContext);
  if (!context) {
    throw new Error("useTodos must be used within a TodosProvider");
  }
  return context;
}
