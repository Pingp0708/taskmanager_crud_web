import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [newDescription, setNewDescription] = useState("");

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const res = await axios.get("http://localhost:8080/api/tasks");
    setTasks(res.data);
  };

  const addTask = async () => {
    if (!newTask.trim()) return;
    await axios.post("http://localhost:8080/api/tasks", {
      title: newTask,
      description: newDescription || "No description",
      completed: false,
    });
    setNewTask("");
    setNewDescription("");
    fetchTasks();
  };

  const toggleTask = async (id, completed) => {
    await axios.put(`http://localhost:8080/api/tasks/${id}`, {
      ...tasks.find((t) => t.id === id),
      completed: !completed,
    });
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(`http://localhost:8080/api/tasks/${id}`);
    fetchTasks();
  };

  return (
    <div className="app-container">
      <div className="task-wrapper">
        <h1 className="title">Task Manager</h1>

        <div className="form">
          <input
            type="text"
            placeholder="Task title..."
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
          />
          <input
            type="text"
            placeholder="Task description..."
            value={newDescription}
            onChange={(e) => setNewDescription(e.target.value)}
          />
          <button onClick={addTask}>Add</button>
        </div>

        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task.id} className="task-card">
              <strong
                style={{
                  textDecoration: task.completed ? "line-through" : "none",
                }}
              >
                {task.title}
              </strong>
              <p>{task.description}</p>
              <button
                className="complete-btn"
                onClick={() => toggleTask(task.id, task.completed)}
              >
                {task.completed ? "Undo" : "Complete"}
              </button>
              <button className="delete-btn" onClick={() => deleteTask(task.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>


      <style>{`
        .app-container {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          background-color: #222;
          color: white;
          font-family: Arial, sans-serif;
          margin-left:600px;
        }

        .task-wrapper {
          width: 600px;
        }

        .title {
          text-align: center;
          margin-bottom: 20px;
        }

        .form {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 20px;
        }

        .form input {
          padding: 8px;
          border: none;
          border-radius: 4px;
        }

        .form button {
          padding: 8px;
          background: #4caf50;
          color: white;
          border: none;
          cursor: pointer;
          border-radius: 4px;
        }

        .task-list {
          list-style: none;
          padding: 0;
        }

        .task-card {
          background: #333;
          padding: 12px;
          margin-bottom: 10px;
          border-radius: 6px;
        }

        .task-card p {
          margin: 5px 0;
          font-size: 14px;
          color: #bbb;
        }

        .complete-btn {
          margin-right: 5px;
          padding: 5px 10px;
          background: #2196f3;
          color: white;
          border: none;
          cursor: pointer;
          border-radius: 4px;
        }

        .delete-btn {
          padding: 5px 10px;
          background: #f44336;
          color: white;
          border: none;
          cursor: pointer;
          border-radius: 4px;
        }
      `}</style>
    </div>
  );
}

export default App;
