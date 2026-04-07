import { useState } from "react"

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

      {/* <span
        style={{
          textDecoration: task.completed ? "line-through" : "none",
          color: task.completed ? "gray" : "black",
          flexGrow: 1,
        }}>
        {task.text}
      </span> */}

      {/* CONDITIONAL RENDERING: Switch between input and span */}
      {isEditing ? (
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          style={{ marginBottom: 0, padding: "5px" }} // Quick style fix
        />
      ) : (
        <span
          style={{ textDecoration: task.completed ? "line-through" : "none" }}>
          {task.text}
        </span>
      )}

      {/* Toggle between Edit/Save buttons */}
      {isEditing ? (
        <button onClick={handleSave} style={{ backgroundColor: "#10b981" }}>
          Save
        </button>
      ) : (
        <button onClick={() => setIsEditing(true)}>Edit</button>
      )}
      <button onClick={() => onDelete(task.id)}>Delete</button>
    </div>
  );
}

export default TodoItem;
