import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./style/index.css";
import App from "./App.tsx";
import { TodosProvider } from "./store/todosStore.tsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  }
])

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <TodosProvider>
      <RouterProvider router={router} />
    </TodosProvider>
  </StrictMode>
);
