import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [boards, setBoards] = useState([]);
  const [title, setTitle] = useState("");

  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const toggleDark = () => {
    document.body.classList.toggle("dark");
  };

  const loadBoards = async () => {
    const res = await axios.get(
      process.env.REACT_APP_API + "/api/boards",
      {
        headers: {
          Authorization: token,
        },
      }
    );

    setBoards(res.data);
  };

  useEffect(() => {
    loadBoards();
    // eslint-disable-next-line
  }, []);

  const createBoard = async () => {
    if (!title) return;

    await axios.post(
      process.env.REACT_APP_API + "/api/boards",
      { title },
      {
        headers: {
          Authorization: token,
        },
      }
    );

    setTitle("");
    loadBoards();
  };

  return (
    <div style={{ padding: 40 }}>
      {/* Top Header */}
      <div
        className="glass"
        style={{
          padding: 25,
          marginBottom: 50,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1 style={{ fontSize: 28 }}>
          ✨ Trello Clone Lite
        </h1>

        <div style={{ display: "flex", gap: 12 }}>
          <button onClick={toggleDark}>🌙</button>

          <button
            className="btn-red"
            onClick={logout}
          >
            Logout
          </button>
        </div>
      </div>

      {/* Create Board Section */}
      <div
        className="glass"
        style={{
          padding: 30,
          marginBottom: 40,
          maxWidth: 900,
        }}
      >
        <h2 style={{ marginBottom: 15 }}>
          Create New Board
        </h2>

        <div style={{ display: "flex", gap: 12 }}>
          <input
            placeholder="Enter board title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <button onClick={createBoard}>
            Create
          </button>
        </div>
      </div>

      {/* Board List */}
      <h2 style={{ marginBottom: 20 }}>
        Your Boards
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill,260px)",
          gap: 25,
        }}
      >
        {boards.map((b) => (
          <div
            key={b._id}
            onClick={() => navigate("/board/" + b._id)}
            className="glass board-card"
          >
            <h3>{b.title}</h3>

            <p style={{ marginTop: 8, opacity: 0.7 }}>
              Click to enter →
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;