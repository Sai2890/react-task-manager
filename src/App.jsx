import { useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  const addTask = () => {
    if (!input.trim()) return;

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        text: input,
        completed: false,
      },
    ]);

    setInput("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map(task =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  return (
    <div className="container">

      <h1>🚀 React Task Manager</h1>

      <p className="task-count">
        Total Tasks: {tasks.length}
      </p>

      <div className="input-box">

        <input
          type="text"
          placeholder="Enter task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button onClick={addTask}>
          Add
        </button>

      </div>

      {tasks.length === 0 ? (
        <p className="empty">
          No tasks yet. Add your first task 🚀
        </p>
      ) : (
        tasks.map(task => (
          <div className="task-card" key={task.id}>
            <span
              className={task.completed ? "completed" : ""}
            >
              {task.text}
            </span>

            <div>
              <button onClick={() => toggleTask(task.id)}>
                ✓
              </button>

              <button onClick={() => deleteTask(task.id)}>
                🗑
              </button>
            </div>
          </div>
        ))
      )}

    </div>
  );
}

export default App;