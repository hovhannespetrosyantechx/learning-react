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
  const [darkMode, setDarkMode] = useState(false);

  const addTask = (text: string) => {
    const newTask: Task = { id: Date.now(), text, completed: false };
    // console.log(newTask);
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
      task.id === id ? { ...task, text: newText } : task,
    );
    setTasks(edditedTask);
  };

  return (
    <main className={`app-shell ${darkMode ? "dark" : "light"}`}>
      <div className="app">
        <div className="app-header">
          <div>
            <h1>ToDo App</h1>
          </div>

          <button
            type="button"
            className="theme-toggle"
            onClick={() => setDarkMode((currentMode) => !currentMode)}
            aria-pressed={darkMode}>
            {darkMode ? "Light mode" : "Dark mode"}
          </button>
        </div>

        <TaskInput onAddTask={addTask} />

        <div className="task-list">
          {tasks.length === 0 ? (
            <p className="empty-state">
              No tasks yet. Add one above to get started.
            </p>
          ) : (
            tasks.map((task) => (
              <TodoItem
                key={task.id}
                task={task}
                onToggle={toggleTask}
                onDelete={deleteTask}
                onEdit={editTask}
              />
            ))
          )}
        </div>
      </div>
    </main>
  );
}

export default App;
