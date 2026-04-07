// import { useState } from "react"

interface TodoProps {
  task: { id: number; text: string; completed: boolean };
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

function TodoItem({ task, onToggle, onDelete }: TodoProps) {
  return (
    <div className="todo-item">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
      />

      <span
        style={{
          textDecoration: task.completed ? "line-through" : "none",
          color: task.completed ? "gray" : "black",
          flexGrow: 1,
        }}>
        {task.text}
      </span>

      <button onClick={() => onDelete(task.id)}>Delete</button>
    </div>
  );
}

export default TodoItem;
