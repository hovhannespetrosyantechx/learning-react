import { useState } from "react";

interface TodoProps {
  task: { id: number; text: string; completed: boolean };
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit: (id: number, newText: string) => void;
}

function TodoItem({ task, onToggle, onDelete, onEdit }: TodoProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);

  const handleSave = () => {
    onEdit(task.id, editText);
    setIsEditing(false);
  };

  return (
    <div className="todo-item">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
      />

      {isEditing ? (
        <input
          type="text"
          className="edit-input"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
        />
      ) : (
        <span
          style={{ textDecoration: task.completed ? "line-through" : "none" }}>
          {task.text}
        </span>
      )}

      {isEditing ? (
        <>
          <button className="save-btn" onClick={handleSave}>
            Save
          </button>
          <button className="cancel-btn" onClick={() => setIsEditing(false)}>
            Cancel
          </button>
        </>
      ) : (
        <>
          <button onClick={() => setIsEditing(true)}><i className="fas fa-pencil-alt"></i></button>
          <button onClick={() => onDelete(task.id)}><i className="fas fa-trash-alt"></i></button>
        </>
      )}
    </div>
  );
}

export default TodoItem;
