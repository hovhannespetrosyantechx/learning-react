import { useState } from "react";
import "./App.css";
import TaskInput from "./components/TaskInput";
import TodoItem from "./components/TodoItem";

export interface Task {
  id: number;
  text: string;
  completed: boolean;
}

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);

  const addTask = (text: string) => {
    const newTask: Task = { id: Date.now(), text, completed: false };

    setTasks([...tasks, newTask]);
  };

  const toggleTask = (id: number) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task,
    );
    setTasks(updatedTasks);
  };

  const deleteTask = (id: number) => {
    const remainingTasks = tasks.filter((task) => task.id !== id);
    setTasks(remainingTasks);
  };

  const editTask = (id: number, newText: string) => {
    const edditedTask = tasks.map((task) =>
      task.id === id ? { ...task, text: newText} : task,
    );
    setTasks(edditedTask);
  };

  return (
    <div className="app">
      <h1>ToDo App</h1>
      <TaskInput onAddTask={addTask} />
      <div>
        {tasks.map((task) => (
          <TodoItem
            key={task.id}
            task={task}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onEdit={editTask}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
