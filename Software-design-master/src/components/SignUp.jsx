import "./styles/SignUp.css";
import { useState ,useEffect } from "react";
import userData from './../Models/userData.json'

const SignUp = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isEmployee, setIsEmployee] = useState(true);

  // Load initial user data

  const handleSignUp = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }

    const newUser = {
        name: email,
        pass: password,
        num: "", // Provide default value for num, logo
        logo: "",
        type: isEmployee ? "employee" : "employer",
      };

      // Update the user data state
    userData.push(newUser);
    // Update the JSON file (This part doesn't actually modify the file on disk, just updates the array in memory)
    localStorage.setItem("1", JSON.stringify(newUser)); // Store user data in local storage

    setError("");
    console.log(userData);
    window.location.href = "/"; // Navigate to the home page
  };

  return (
    <div id="background">
      <div className="login_page">
        <form action="" onSubmit={handleSignUp}>
          <h1>ایجاد حساب</h1>
          <div className="form-group">
            <label htmlFor="">نام و نام خانوادگی</label>
            <input
              type="text"
              placeholder="             نام و نام خانوادگی خود را وارد کنید"
            />
          </div>
          <div className="form-group">
            <label htmlFor="">ایمیل</label>
            <input
              type="email"
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              placeholder="                                  ایمیل خود را وارد کنید"
            />
          </div>
          <div className="form-group">
            <label htmlFor="">رمز عبور</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="                               رمز عبور خود را وارد کنید"
            />
            {error && <p className="error-message text-red-500">{error}</p>}
          </div>
          <div className="form-radio">
            <div className="div1">
              <label htmlFor="">کارجو هستم</label>
              <input
                type="radio"
                name="select"
                onChange={() => setIsEmployee(true)}
                checked={isEmployee}
              />
            </div>
            <div className="div2">
              <label htmlFor="">کارفرما هستم</label>
              <input
                type="radio"
                name="select"
                onChange={() => setIsEmployee(false)}
                checked={!isEmployee}
              />
            </div>
          </div>
          <div className="button-form">
            <button>ایجاد حساب</button>
          </div>
        </form>
      </div>
      <div>
        <img src="../../Image/email" alt="" />
      </div>
    </div>
  );
};

export default SignUp;
