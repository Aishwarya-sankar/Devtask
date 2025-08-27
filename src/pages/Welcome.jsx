import { useNavigate } from "react-router-dom";

export default function Welcome() {
  const navigate = useNavigate();
  return (
    <div className="welcome-screen">
      <div className="content">
        <h1 className="h1">Welcome to PopX</h1>
        <p className="muted">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>

        <button className="btn primary" onClick={() => navigate("/register")}>
          Create Account
        </button>

        <button className="btn secondary" onClick={() => navigate("/login")}>
          Already Registered? Login
        </button>
      </div>
    </div>
  );
}
