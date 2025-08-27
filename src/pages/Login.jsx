import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

export default function Login() {
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  const canLogin = useMemo(
    () => emailOk(email) && pw.trim().length >= 4,
    [email, pw]
  );

  function handleSubmit(e) {
    e.preventDefault();
    setErr("");

    const saved = localStorage.getItem("popx_user");
    if (!saved) {
      setErr("No account found. Please create one.");
      return;
    }
    const user = JSON.parse(saved);
    if (
      email.trim().toLowerCase() === user.email.trim().toLowerCase() &&
      pw === user.password
    ) {
      localStorage.setItem("popx_logged_in", "1");
      navigate("/account");
    } else {
      setErr("Invalid email or password.");
    }
  }

  useEffect(() => {
   
    if (localStorage.getItem("popx_logged_in") === "1") {
      navigate("/account");
    }
  }, [navigate]);

  return (
    <div className="screen">
      <div className="content">
        <h1 className="h1">Signin to your<br/>PopX account</h1>
        <p className="muted">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>

        <form onSubmit={handleSubmit} className="form">
          <label>
            <span>Email Address</span>
            <input
              type="email"
              placeholder="Enter email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>

          <label>
            <span>Password</span>
            <input
              type="password"
              placeholder="Enter password"
              value={pw}
              onChange={(e) => setPw(e.target.value)}
            />
          </label>

          {err && <div className="error">{err}</div>}

          <button className="btn primary" disabled={!canLogin}>
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
