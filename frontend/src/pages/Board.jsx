import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import Column from "../components/Column";

function Board() {
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const toggleDark = () => {
    document.body.classList.toggle("dark");
  };

  const loadTasks = async () => {
    const res = await axios.get(
      process.env.REACT_APP_API + "/api/tasks/" + id,
      {
        headers: {
          Authorization: token,
        },
      }
    );

    setTasks(res.data);
  };

  useEffect(() => {
    loadTasks();
    // eslint-disable-next-line
  }, []);

  const createTask = async () => {
    if (!title) return;

    await axios.post(
      process.env.REACT_APP_API + "/api/tasks",
      {
        title,
        boardId: id,
      },
      {
        headers: {
          Authorization: token,
        },
      }
    );

    setTitle("");
    loadTasks();
  };

  const updateStatus = async (taskId, status) => {
    await axios.put(
      process.env.REACT_APP_API + "/api/tasks/" + taskId,
      {
        status,
      },
      {
        headers: {
          Authorization: token,
        },
      }
    );

    loadTasks();
  };

  const todo = tasks.filter((t) => t.status === "todo");
  const doing = tasks.filter((t) => t.status === "doing");
  const done = tasks.filter((t) => t.status === "done");

  return (
    <div style={{ padding: 40 }}>
      {/* Header */}
      <div
        className="glass"
        style={{
          padding: 25,
          marginBottom: 40,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1>✨ Board Workspace</h1>

        <div style={{ display: "flex", gap: 12 }}>
          <button onClick={toggleDark}>🌙</button>

          <button className="btn-red" onClick={logout}>
            Logout
          </button>
        </div>
      </div>

      {/* Add Task */}
      <div
        className="glass"
        style={{
          padding: 25,
          marginBottom: 40,
          maxWidth: 600,
        }}
      >
        <h2 style={{ marginBottom: 12 }}>
          Add New Task
        </h2>

        <div style={{ display: "flex", gap: 12 }}>
          <input
            placeholder="Enter task title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <button onClick={createTask}>
            Add
          </button>
        </div>
      </div>

      {/* Kanban Columns */}
      <div
        style={{
          display: "flex",
          gap: 30,
          alignItems: "flex-start",
          overflowX: "auto",
          paddingBottom: 20,
        }}
      >
        <Column
          title="Todo"
          tasks={todo}
          status="todo"
          updateStatus={updateStatus}
          reload={loadTasks}
        />

        <Column
          title="Doing"
          tasks={doing}
          status="doing"
          updateStatus={updateStatus}
          reload={loadTasks}
        />

        <Column
          title="Done"
          tasks={done}
          status="done"
          updateStatus={updateStatus}
          reload={loadTasks}
        />
      </div>
    </div>
  );
}

export default Board;