import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

function InitialsAvatar({ name = "" }) {
  const initials = name
    .split(" ")
    .filter(Boolean)
    .map((p) => p[0]?.toUpperCase())
    .slice(0, 2)
    .join("");
  return <div className="avatar">{initials || "U"}</div>;
}

export default function Account() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const u = localStorage.getItem("popx_user");
    if (!u || localStorage.getItem("popx_logged_in") !== "1") {
      navigate("/login");
      return;
    }
    setUser(JSON.parse(u));
  }, [navigate]);

  const emailPretty = useMemo(() => {
    if (!user?.email) return "";
    const [a, b] = user.email.split("@");
    return `${a?.[0]?.toUpperCase()}${a?.slice(1)}@${b?.charAt(0)?.toUpperCase()}${b?.slice(1)}`;
  }, [user]);

  if (!user) return null;

  return (
    <div className="screen">
      <div className="content">
        <div className="card header">
          <div className="title">Account Settings</div>
        </div>

        <div className="profile-row">
          <InitialsAvatar name={user.fullName} />
          <div className="who">
            <div className="name">
              {user.fullName}
             
            </div>
            <div className="email">{emailPretty}</div>
          </div>
        </div>

        <p className="bio">{user.bio}</p>
        
      </div>
    </div>
  );
}
