export const AddToDo = ({
  toDoItem,
  addTodo,
  handleOnClick,
  handleOnchange,
}) => {
  return (
    <div className="w-[80%]  items-center mx-auto my-2  flex flex-row">
      <div className="w-[80%">
        <input
          type="text"
          onChange={handleOnchange}
          value={addTodo}
          placeholder="Enter you Good Day"
          className="w-full h-9 md:h-16 border  border-gray-500 px-2 md:px-5 rounded-tl-md rounded-bl-md outline-none"
        />
      </div>
      <button
        className="w-[20%] text-sm md:text-2xl bg-sky-500 hover:bg-sky-600 px-2 md:px-8 h-9 md:h-16 rounded-tr-md rounded-br-md"
        onClick={handleOnClick}
      >
        Add
      </button>
    </div>
  );
};
