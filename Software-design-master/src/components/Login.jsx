import { useState } from "react";
import { FaEyeSlash } from "react-icons/fa6";
import usersData from "../Models/userData.json"; // Import the JSON file
import "./styles/Login.css";
import Home from "./home";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    // Validation logic
    if (!email.trim() || !password.trim()) {
      setError("Please enter both email and password.");
      return;
    }

    const user = usersData.find(
      (userData) =>
        userData.name === email.trim() && userData.pass === password.trim()
    );
    if (!user) {
      setError("Incorrect username or password. Please try again.");
      return;
    }
    setError("");
    // If authentication successful, you can proceed with your logic here
    console.log("Login successful for user:", user.name);
    localStorage.setItem("1", JSON.stringify(user));
    window.location.href = "/"; // Navigate to the home page
  };

  return (
    <div className="body">
      <div className="container" id="container">
        <div className="form-container sign-in">
          <form onSubmit={handleLogin}>
            <h1>ورود</h1>
            <input
              type="email"
              placeholder="ایمیل"
              onChange={(e) => setEmail(e.target.value)}
              value={email}
            />
            <input
              type="password"
              placeholder="رمز عبور"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {error && <p className="error-message text-red-500">{error}</p>}
            <a href="/forget-password">رمز خود را فراموش کرده اید؟</a>
            <button
              type="submit"
              className="bg-purple-120 hover:border-blue-700 px-12 py-2 rounded-2xl"
            >
              ورود
            </button>
          </form>
        </div>
        <div className="toggle-container">
          <div className="toggle">
            <div className="toggle-panel toggle-right bg-purple-120">
              <h1>سلام دوست من</h1>
              <p>
                برای استفاده از تمامی امکانات وب سایت، حساب کاربری ایجاد کنید.{" "}
              </p>
              <button className="active hover:border-blue-700" id="register">
                <a href="/signup">ایجاد حساب</a>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
