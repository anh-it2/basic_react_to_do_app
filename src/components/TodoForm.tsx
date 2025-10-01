import React, { useState } from "react";

type TodoFormProps = {
    addTodo: (text: string) => void
}

export default function TodoForm({ addTodo }: TodoFormProps) {
  const [task, setTask] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!task.trim()) {
      setError("Vui lòng nhập công việc!");
      return;
    }
    addTodo(task.trim());
    setTask("");
    setError("");
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="flex gap-2 mb-2">
        <input
          type="text"
          placeholder="Nhập công việc"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          className="flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
        >
          Thêm
        </button>
      </form>
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </>
  );
}
