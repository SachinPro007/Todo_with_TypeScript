// import React from 'react'

// import AddTodo from "./components/AddTodo";
// import NavActionTab from "./components/NavActionTab";
// import Todos from "./components/Todos";
import { AddTodo, NavActionTab, Todos } from "./components/index";

function App() {
  return (
    // <main className="flex justify-center items-center h-screen flex-col">
    //   <h1>TODO REACT + TYPESCRIPT</h1>
    //   <NavActionTab />
    //   <AddTodo />
    //   <Todos />
    // </main>

    <main className="flex justify-center items-center min-h-screen bg-gray-100 text-gray-800 p-4">
      <div className="flex flex-col items-center w-full max-w-lg p-6 bg-white rounded-xl shadow-2xl">
        <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600 mb-0 drop-shadow-lg">
          TODO REACT + TYPESCRIPT
        </h1>
        <NavActionTab />
        <AddTodo />
        <Todos />
      </div>
    </main>
  );
}

export default App;
