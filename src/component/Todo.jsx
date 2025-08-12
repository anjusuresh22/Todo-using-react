import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './todo.css';

export default function Todo() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  // Load tasks from backend
  useEffect(() => {
    axios.get("http://localhost:5000/tasks")
      .then(res => setTasks(res.data))
      .catch(err => console.log(err));
  }, []);

  // Add task
  const addTask = () => {
    if (!task.trim()) return;
    axios.post("http://localhost:5000/tasks", { text: task })
      .then(res => {
        setTasks([...tasks, res.data]);
        setTask("");
      })
      .catch(err => console.log(err));
  };

  // Delete task
  const deleteTask = (id) => {
    axios.delete(`http://localhost:5000/tasks/${id}`)
      .then(() => {
        setTasks(tasks.filter(t => t._id !== id));
      })
      .catch(err => console.log(err));
  };

  return (
    <div className='container'>
      <h1>To-do List</h1>
      <div className='name'>
        <input
          type="text"
          placeholder='Add a Task'
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <br /><br />
        <button className="add" onClick={addTask}>Add</button>
      </div>

      <ul id="taskList">
        {tasks.map((t) => (
          <li key={t._id}>
            {t.text}
            <button onClick={() => deleteTask(t._id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
