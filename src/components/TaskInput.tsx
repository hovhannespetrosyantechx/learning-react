import { useState } from "react";

interface Props {
  onAddTask: (text: string) => void;
}

function TaskInput({ onAddTask }: Props) {
  const [inputValue, setInputValue] = useState("");

  const InputButton = () => {
    if (inputValue !== "") {
      onAddTask(inputValue);
      setInputValue("");
    }
  };

  return (
    <div className="task-input-container">
      <input
        type="text"
        value={inputValue}
        placeholder="Type a task..."
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button onClick={InputButton}>Add Task</button>
    </div>
  );
}

export default TaskInput;
