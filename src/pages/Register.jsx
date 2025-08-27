import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "yes", 
  });
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  const required =
    form.fullName.trim() &&
    /^\d{10}$/.test(form.phone.trim()) &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()) &&
    form.password.trim().length >= 4 &&
    form.agency;

  function handleSubmit(e) {
    e.preventDefault();
    setErr("");

    if (!required) {
      setErr("Please fill all required fields correctly.");
      return;
    }

    const user = {
      fullName: form.fullName.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      password: form.password,
      company: form.company.trim(),
      agency: form.agency === "yes",
      bio:
        "Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam",
    };

    localStorage.setItem("popx_user", JSON.stringify(user));
    localStorage.setItem("popx_logged_in", "1");
    navigate("/account");
  }

  useEffect(() => {
    if (localStorage.getItem("popx_logged_in") === "1") {
      navigate("/account");
    }
  }, [navigate]);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <div className="screen">
      <div className="content">
        <h1 className="h1">Create your<br/>PopX account</h1>

        <form onSubmit={handleSubmit} className="form">
          <label>
            <span>Full Name*</span>
            <input placeholder="Marry Doe" value={form.fullName} onChange={set("fullName")} />
          </label>

          <label>
            <span>Phone number*</span>
            <input placeholder="9876543210" value={form.phone} onChange={set("phone")} />
          </label>

          <label>
            <span>Email address*</span>
            <input type="email" placeholder="marry@email.com" value={form.email} onChange={set("email")} />
          </label>

          <label>
            <span>Password*</span>
            <input type="password" placeholder="••••" value={form.password} onChange={set("password")} />
          </label>

          <label>
            <span>Company name</span>
            <input placeholder="Company name" value={form.company} onChange={set("company")} />
          </label>

          <fieldset className="radios">
            <legend>Are you an Agency?*</legend>
            <label className="radio">
              <input
                type="radio"
                name="agency"
                value="yes"
                checked={form.agency === "yes"}
                onChange={set("agency")}
              />
              <span>Yes</span>
            </label>
            <label className="radio">
              <input
                type="radio"
                name="agency"
                value="no"
                checked={form.agency === "no"}
                onChange={set("agency")}
              />
              <span>No</span>
            </label>
          </fieldset>

          {err && <div className="error">{err}</div>}

          <button className="btn primary">Create Account</button>
        </form>
      </div>
    </div>
  );
}
