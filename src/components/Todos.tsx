import { useSearchParams } from "react-router-dom";
import { useTodos } from "../store/todosStore";
import TodoTask from "./Todo";

function Todos() {
  const { todos } = useTodos();
  const [searchParams] = useSearchParams();
  const tab = searchParams.get("tab") || "all";

  // filter todo base on active tab
  const filteredTodos = todos.filter((todo) => {
    switch (tab) {
      case "active":
        return !todo.completed;
        break;
      case "completed":
        return todo.completed;
        break;

      default:
        return todo;
        break;
    }
  });

  return (
    <div className="w-full max-w-md mt-4 max-h-64 overflow-auto bg-white rounded-xl shadow-xl p-4 space-y-3">
      {filteredTodos.length === 0 ? (
        <p className="text-center text-gray-500 py-4">No tasks to display.</p>
      ) : (
        filteredTodos.map((todo) => <TodoTask key={todo.id} todo={todo} />)
      )}
    </div>
  );
}

export default Todos;


