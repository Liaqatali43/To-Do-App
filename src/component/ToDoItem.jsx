import { MdDeleteForever } from "react-icons/md";

export function ToDoItem({ toDoItem, handleDelete }) {
  return (
    <div className="w-[80%]   mx-auto my-10 ">
      {toDoItem.map((item, index) => {
        return (
          <div className="flex flex-row my-5 md:my-10" key={index}>
            <div className="flex justify-center items-center  flex-row gap-3 p-2 text-sm  md:text-2xl overflow-hidden">
              <div>
                <input type="checkbox" className="w-3 h-3 md:w-5 md:h-5" />
              </div>

              <div>
                <p className="">{item}</p>
              </div>
            </div>

            <button className="ml-auto  rounded-full w-4 h-4 md:w-8 md:h-8 flex items-center justify-center hover:bg-gray-300">
              <MdDeleteForever
                className="    "
                onClick={() => handleDelete(item)}
              />
            </button>
          </div>
        );
      })}
    </div>
  );
}
