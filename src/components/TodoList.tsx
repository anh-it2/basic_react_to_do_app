import type { TodoType } from "../modal/type";
import TodoItem from "./TodoItem";

type TodoListProps = {
    todos: TodoType[],
    toggleComplete: (id: number) => void,
    deleteTodo: (id: number) => void
}

export default function TodoList({ todos, toggleComplete, deleteTodo }: TodoListProps) {
  return (
    <ul className="mt-4">
      {todos.length === 0 && (
        <p className="text-gray-500 text-center">Chưa có công việc nào</p>
      )}
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          toggleComplete={toggleComplete}
          deleteTodo={deleteTodo}
        />
      ))}
    </ul>
  );
}
