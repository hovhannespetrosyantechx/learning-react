import { useState } from "react";
import "./App.css";
import TaskInput from "./components/TaskInput";
import TodoItem from "./components/TodoItem";
import FilterBar from "./components/FilterBar";

export interface Task {
  id: number;
  text: string;
  completed: boolean;
}

type Filter = "all" | "pending" | "completed";

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [darkMode, setDarkMode] = useState(false);
  const [filter, setFilter] = useState<Filter>("all");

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
    const editedTask = tasks.map((task) =>
      task.id === id ? { ...task, text: newText } : task,
    );
    setTasks(editedTask);
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "pending") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  const counts = {
    all: tasks.length,
    pending: tasks.filter((t) => !t.completed).length,
    completed: tasks.filter((t) => t.completed).length,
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

        <FilterBar current={filter} onChange={setFilter} counts={counts} />

        <div className="task-list">
          {filteredTasks.length === 0 ? (
            <p className="empty-state">
              {tasks.length === 0
                ? "No tasks yet. Add one above to get started."
                : `No ${filter} tasks.`}
            </p>
          ) : (
            filteredTasks.map((task) => (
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
