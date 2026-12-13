
import { useEffect, useState } from "react";
import "./App.css";

const API = "http://localhost:5000/api/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");
  const [filter, setFilter] = useState("All");
  const [error, setError] = useState("");

  async function loadTasks() {
    try {
      const response = await fetch(API);
      if (!response.ok) throw new Error("Could not load tasks");
      const data = await response.json();
      setTasks(data);
      setError("");
    } catch {
      setError("Cannot connect to server. Make sure backend is running.");
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  async function addTask(e) {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      const response = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, priority, dueDate })
      });

      if (!response.ok) throw new Error("Unable to add task");

      setTitle("");
      setDescription("");
      setPriority("Medium");
      setDueDate("");
      setError("");
      loadTasks();
    } catch {
      setError("Task could not be added. Check your backend.");
    }
  }

  async function toggleTask(task) {
    try {
      await fetch(`${API}/${task._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...task, completed: !task.completed })
      });
      loadTasks();
    } catch {
      setError("Could not update task.");
    }
  }

  async function deleteTask(id) {
    if (!window.confirm("Delete this task?")) return;

    try {
      await fetch(`${API}/${id}`, { method: "DELETE" });
      loadTasks();
    } catch {
      setError("Could not delete task.");
    }
  }

  const filteredTasks = tasks.filter(task => {
    if (filter === "Active") return !task.completed;
    if (filter === "Completed") return task.completed;
    return true;
  });

  const completed = tasks.filter(task => task.completed).length;
  const pending = tasks.length - completed;

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>✦ TaskFlow</h2>
        <p className="side-label">WORKSPACE</p>
        <p className="side-active">▦ &nbsp; My Tasks</p>
        <p>✓ &nbsp; Task Overview</p>
        <div className="side-bottom">Stay focused. Get things done.</div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <h1>My Tasks</h1>
            <p>Organize your work and make every day productive.</p>
          </div>
          <span className="profile">TF</span>
        </header>

        <section className="stats">
          <div className="stat-card">
            <span>Total Tasks</span>
            <h2>{tasks.length}</h2>
          </div>
          <div className="stat-card">
            <span>Pending Tasks</span>
            <h2>{pending}</h2>
          </div>
          <div className="stat-card">
            <span>Completed Tasks</span>
            <h2>{completed}</h2>
          </div>
        </section>

        <section className="content">
          <div className="panel">
            <h2>Create a New Task</h2>
            <form onSubmit={addTask}>
              <label>Task title *</label>
              <input
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="What needs to be done?"
                required
              />

              <label>Description</label>
              <textarea
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder="Add task details..."
              />

              <div className="form-row">
                <div>
                  <label>Priority</label>
                  <select value={priority} onChange={e => setPriority(e.target.value)}>
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                  </select>
                </div>
                <div>
                  <label>Due date</label>
                  <input
                    type="date"
                    value={dueDate}
                    onChange={e => setDueDate(e.target.value)}
                  />
                </div>
              </div>

              <button className="add-button" type="submit">+ Add Task</button>
            </form>
          </div>

          <div className="panel task-panel">
            <div className="task-heading">
              <div>
                <h2>Task List</h2>
                <p>Your tasks in one place</p>
              </div>
              <select value={filter} onChange={e => setFilter(e.target.value)}>
                <option>All</option>
                <option>Active</option>
                <option>Completed</option>
              </select>
            </div>

            {error && <p className="error">{error}</p>}

            {filteredTasks.length === 0 ? (
              <div className="empty">
                <div>✓</div>
                <h3>No tasks found</h3>
                <p>Add a task to get started.</p>
              </div>
            ) : (
              filteredTasks.map(task => (
                <div className="task-item" key={task._id}>
                  <input
                    type="checkbox"
                    checked={!!task.completed}
                    onChange={() => toggleTask(task)}
                  />
                  <div className="task-info">
                    <h3 className={task.completed ? "done" : ""}>{task.title}</h3>
                    <p>{task.description}</p>
                    <small>
                      {task.priority || "Medium"} priority
                      {task.dueDate ? ` · Due: ${new Date(task.dueDate).toLocaleDateString()}` : ""}
                    </small>
                  </div>
                  <button className="delete-button" onClick={() => deleteTask(task._id)}>
                    Delete
                  </button>
                </div>
              ))
            )}
          </div>
        </section>
        <footer>© 2026 TaskFlow · Manage your tasks efficiently</footer>
      </main>
    </div>
  );
}

export default App;
