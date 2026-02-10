import React, { useState } from "react";
import { AddToDo } from "./component/AddToDo";
import { ToDoItem } from "./component/ToDoItem";
import { Header } from "./UI/Header";
import { Footer } from "./UI/Footer";

const App = () => {
  const initialState = [
    "Buy groceries for dinner",
    "Finish the quarterly report",
    "Call mom for her birthday",
    "Research new productivity tools for the team meeting next Tuesday",
  ];
  const [addTodo, setAddTodo] = useState("");

  const [toDoItem, setToDoItem] = useState(initialState);

  const [itemCount, setItemCount] = useState(4);

  const handleOnchange = (event) => {
    setAddTodo(event.target.value);
  };

  const handleDelete = (todoItemDelete) => {
    const newDeleteItem = toDoItem.filter((item) => item !== todoItemDelete);
    setToDoItem(newDeleteItem);

    setItemCount((prev) => prev - 1);
  };

  const handleOnClick = () => {
    if (addTodo != "") {
      setToDoItem([...toDoItem, addTodo]);

      setAddTodo("");
      setItemCount((item) => item + 1);
    }
  };
  return (
    <main>
      <div className="m-10 border bg-white">
        <div className="w-[85%] h-full mx-auto">
          <Header />
          <AddToDo
            addTodo={addTodo}
            toDoItem={toDoItem}
            handleOnchange={handleOnchange}
            handleOnClick={handleOnClick}
          />
          <ToDoItem toDoItem={toDoItem} handleDelete={handleDelete} />
          <Footer count={itemCount} />
        </div>
      </div>
    </main>
  );
};

export default App;
