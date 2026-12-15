import { useState } from "react";
import { useAuth } from "../../context/useAuth";
import { useNavigate } from "react-router-dom";
import { getErrorMessage } from "../../utils/api";
import { Eye, EyeOff } from "lucide-react";
import useOpenModal from "../../context/useOpenModal";

const initial = {
  email: "",
  password: "",
};
const Login = ({ openReg }) => {
  const { login } = useAuth();
  const { closeLogReg } = useOpenModal();
  const [form, setForm] = useState(initial);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  const change = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      setBusy(true);
      const response = await login({ ...form });
      console.log("Login successfull!", response);
      closeLogReg();
      navigate("/dashboard");
    } catch (error) {
      setError(getErrorMessage(error));
    } finally {
      setBusy(false);
    }
  };
  return (
    <form className="form-container" onSubmit={handleSubmit}>
      <div className="form-fields">
        <label>
          Email
          <input
            className="form-input"
            type="email"
            autoComplete="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={change}
          />
        </label>
        <label>
          <div className="password-label">
            <h1>Passwod</h1>
            <p>abc</p>
          </div>
          <div className="password-field">
            <input
              className="form-input"
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="password"
              value={form.password}
              onChange={change}
            />
            <button
              onClick={() => setShowPassword(!showPassword)}
              type="button"
              className="password-toggle"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </label>
        {error && <div className="msg-error">{error}</div>}
        <button
          className="primary-btn full-width"
          type="submit"
          disabled={busy}
        >
          {busy ? "Logging in..." : "Login"}
        </button>
        <p className="auth-footer">
          Don't have Account ? <button type="button" onClick={openReg}>Register</button>
        </p>
      </div>
    </form>
  );
};

export default Login;
