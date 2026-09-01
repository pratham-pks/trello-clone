import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isDark, setIsDark] = useState(
    document.body.classList.contains("dark")
  );

  const navigate = useNavigate();

  const toggleDark = () => {
    document.body.classList.toggle("dark");
    setIsDark(document.body.classList.contains("dark"));
  };

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        process.env.REACT_APP_API + "/api/auth/login",
        {
          email,
          password,
        }
      );

      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch {
      alert("Invalid email or password");
    }
  };

  return (
    <div
      className="page"
      style={{
        position: "relative",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        paddingTop: "110px",
        paddingBottom: "80px",
      }}
    >
      {/* Top Left Title */}
      <div
        style={{
          position: "absolute",
          top: "28px",
          left: "32px",
          zIndex: 10,
        }}
      >
        <h2
          style={{
            margin: 0,
            fontSize: "22px",
            fontWeight: 700,
            color: isDark ? "#ffffff" : "#111827",
          }}
        >
          Trello Clone Lite
        </h2>
      </div>

      {/* Top Right Buttons */}
      <div
        style={{
          position: "absolute",
          top: "20px",
          right: "32px",
          display: "flex",
          gap: "12px",
          zIndex: 10,
        }}
      >
        <button
          onClick={toggleDark}
          style={{
            minWidth: "54px",
          }}
        >
          {isDark ? "☀️" : "🌙"}
        </button>

        <button
          onClick={() => navigate("/register")}
          style={{
            background: "linear-gradient(135deg,#ec4899,#8b5cf6)",
          }}
        >
          Register
        </button>
      </div>

      {/* Login Card */}
      <div
        className="glass"
        style={{
          width: "380px",
          padding: "40px",
          textAlign: "center",
          position: "relative",
        }}
      >
        <h2
          style={{
            marginBottom: "6px",
            color: isDark ? "#ffffff" : "#111827",
          }}
        >
          Welcome 👋
        </h2>

        <p
          style={{
            marginBottom: "25px",
            opacity: 0.7,
            color: isDark ? "#cbd5e1" : "#6b7280",
          }}
        >
          Login to continue
        </p>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            width: "100%",
            marginBottom: "12px",
          }}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: "100%",
            marginBottom: "18px",
          }}
        />

        <button
          onClick={handleLogin}
          style={{
            width: "100%",
          }}
        >
          Login
        </button>

        <p
          onClick={() => navigate("/register")}
          style={{
            marginTop: "20px",
            cursor: "pointer",
            color: "#007aff",
            fontWeight: 500,
          }}
        >
          Create new account
        </p>
      </div>

      {/* Hero Text */}
      <div
        style={{
          marginTop: "80px",
          textAlign: "center",
          maxWidth: "900px",
          padding: "0 24px",
        }}
      >
        <h1
          style={{
            fontSize: "clamp(48px, 8vw, 88px)",
            fontWeight: 800,
            lineHeight: 1,
            marginBottom: "22px",
            color: isDark ? "#f8fafc" : "#111827",
          }}
        >
          Organize Work.
          <br />
          <span
            style={{
              background:
                "linear-gradient(90deg,#ec4899,#8b5cf6,#60a5fa)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Achieve More.
          </span>
        </h1>

        <p
          style={{
            fontSize: "clamp(18px, 2vw, 24px)",
            lineHeight: 1.7,
            color: isDark ? "#cbd5e1" : "#6b7280",
            maxWidth: "760px",
            margin: "0 auto",
          }}
        >
          A modern and productivity platform built for teams and individuals.
          Clean UI, Smooth Drag & Drop Real productivity.
        </p>
      </div>
    </div>
  );
}

export default Login;