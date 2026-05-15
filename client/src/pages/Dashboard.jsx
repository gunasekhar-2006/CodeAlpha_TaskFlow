import { useState, useEffect }
from "react";

import Sidebar
from "../components/Sidebar";

const Dashboard = () => {

  const [task, setTask] =
  useState("");

const [priority, setPriority] =
  useState("Medium");

const [category, setCategory] =
  useState("Work");

  const [tasks, setTasks] =
    useState(() => {

      const storedTasks =
        localStorage.getItem("tasks");

      return storedTasks
        ? JSON.parse(storedTasks)
        : [];
    });

  useEffect(() => {

    localStorage.setItem(
      "tasks",
      JSON.stringify(tasks)
    );

  }, [tasks]);

  const addTask = () => {

    if(task==="") return;

    const newTask = {
  id:Date.now(),
  title:task,
  completed:false,
  priority,
  category,
};

    setTasks([...tasks, newTask]);

    setTask("");
  };

  const toggleTask = (id) => {

    const updatedTasks =
      tasks.map((task)=>{

        if(task.id===id){

          return {
            ...task,
            completed:
            !task.completed,
          };
        }

        return task;
      });

    setTasks(updatedTasks);
  };

  const deleteTask = (id) => {

    setTasks(
      tasks.filter(
        (task)=>task.id!==id
      )
    );
  };

  const completedTasks =
    tasks.filter(
      (task)=>task.completed
    ).length;

  return (

    <div className="app-layout">

      <Sidebar />

      <div className="main-content">

        <div className="topbar">

          <h1>
            Project Dashboard
          </h1>

          <div>

  <h3
    style={{
      color:"#38bdf8",
      marginBottom:"5px",
    }}
  >
    Good Evening, Guna 👋
  </h3>

  <p style={{ color:"#94a3b8" }}>
    Organize your work efficiently
  </p>

</div>

        </div>

        <div className="stats-grid">

          <div className="stat-card">
            <h2>Total Tasks</h2>
            <h1>{tasks.length}</h1>
          </div>

          <div className="stat-card">
            <h2>Completed</h2>
            <h1>{completedTasks}</h1>
          </div>

          <div className="stat-card">
            <h2>Pending</h2>
            <h1>
              {tasks.length-completedTasks}
            </h1>
          </div>

        </div>

        <div className="tasks-section">

          <h1>Manage Tasks</h1>

          <div className="task-form">

  <input
    type="text"
    placeholder="Enter new task..."
    value={task}
    onChange={(e)=>
      setTask(e.target.value)
    }
  />

  <select
    value={priority}
    onChange={(e)=>
      setPriority(e.target.value)
    }
    className="select-box"
  >

    <option>High</option>
    <option>Medium</option>
    <option>Low</option>

  </select>

  <select
    value={category}
    onChange={(e)=>
      setCategory(e.target.value)
    }
    className="select-box"
  >

    <option>Work</option>
    <option>Study</option>
    <option>Personal</option>

  </select>

  <button
    className="btn"
    onClick={addTask}
  >
    Add Task
  </button>

</div>

          {
            tasks.length===0
            ? (
              <p className="empty-state">
                No tasks added yet.
              </p>
            )
            : (
              <div className="tasks-grid">

                {
                  tasks.map((task)=>(

                    <div
                      className="task-card"
                      key={task.id}
                    >

                      <h3>
                        {task.title}
                      </h3>

                      <p>
  Category:
  {" "}
  <span style={{ color:"#38bdf8" }}>
    {task.category}
  </span>
</p>

<p>
  Priority:
  {" "}
  <span
    style={{
      color:
      task.priority==="High"
      ? "red"
      : task.priority==="Medium"
      ? "orange"
      : "lightgreen",
    }}
  >
    {task.priority}
  </span>
</p>

                      <p
                        className={
                          task.completed
                          ? "completed"
                          : "pending"
                        }
                      >

                        {
                          task.completed
                          ? "Completed"
                          : "Pending"
                        }

                      </p>

                      <div
                        className="task-buttons"
                      >

                        <button
                          className="btn"
                          onClick={() =>
                            toggleTask(task.id)
                          }
                        >

                          {
                            task.completed
                            ? "Undo"
                            : "Complete"
                          }

                        </button>

                        <button
                          className="btn"
                          onClick={() =>
                            deleteTask(task.id)
                          }
                        >
                          Delete
                        </button>

                      </div>

                    </div>
                  ))
                }

              </div>
            )
          }

        </div>

      </div>

    </div>
  );
};

export default Dashboard;