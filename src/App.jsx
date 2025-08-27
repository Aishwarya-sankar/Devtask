import { Routes, Route, Navigate, Link, useNavigate } from "react-router-dom";
import Welcome from "./pages/Welcome.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Account from "./pages/Account.jsx";

export default function App() {
  return (
    <div className="app-outer">
      <div className="phone-frame">
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/account" element={<Account />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>

      {/* Footer credit (optional) */}
      <div className="footer">
        <Link to="/" className="link-quiet">PopX Mock UI</Link>
      </div>
    </div>
  );
}
