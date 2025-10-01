import type { TodoType } from "../modal/type";

type TodoItemProps = {
    todo: TodoType,
    toggleComplete: (id:number) => void,
    deleteTodo: (id: number) => void
}

export default function TodoItem({ todo, toggleComplete, deleteTodo } : TodoItemProps) {
  return (
    <li className="flex justify-between items-center px-3 py-2 border-b">
      <span
        onClick={() => toggleComplete(todo.id)}
        className={`flex-1 cursor-pointer ${
          todo.completed ? "line-through text-gray-400" : ""
        }`}
      >
        {todo.name}
      </span>
      <button
        onClick={() => deleteTodo(todo.id)}
        className="ml-2 px-2 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600"
      >
        X
      </button>
    </li>
  );
}
