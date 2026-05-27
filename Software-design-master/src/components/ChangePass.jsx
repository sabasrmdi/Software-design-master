import React, { useState } from "react";
import usersData from "../Models/userData.json"; // Import the JSON file

const Erfan = usersData[0]; // Assuming Erfan is the first user in your data

const ChangePass = () => {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordChanged, setPasswordChanged] = useState(false);

  const handleChangePassword = () => {
    if (newPassword === confirmPassword) {
      // If the new password matches the confirmation
      Erfan.pass = newPassword; // Update Erfan's password (you may need backend logic for this)
      setPasswordChanged(true); // Set a flag indicating the password has been changed
      console.log(Erfan.pass);
      setNewPassword('');
      setConfirmPassword('');
    } else {
      alert("Passwords do not match. Please try again."); // Alert for mismatched passwords
    }
  };

  return (
    <div className="w-full min-h-screen flex justify-center items-center">
      <div className="w-[450px] flex-col items-center justify-center border rounded-lg h-[460px] py-8 bg-white ">
        <h1 className="text-center m-8">رمز عبور جدید</h1>
        <div className="m-2">
          <div className="text-end text-slate-600 m-4">
            رمز عبور جدید را وارد کنید
          </div>
          <form className="text-center" action="">
            <input
              type="password"
              className="border border-slate-400 rounded-2xl w-10/12 h-12 p-3"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
          </form>
        </div>

        <div className="m-2">
          <div className="text-end text-slate-600  m-4"> تکرار رمز عبور</div>
          <form className="text-center" action="">
            <input
              type="password"
              className="border border-slate-400 rounded-2xl w-10/12 h-12 p-3"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </form>
        </div>
        <div className="text-center">
          <button
            className="text-center hover:border-blue-700 m-12 mb-20 w-[200px] bg-purple-120 rounded-lg h-[40px] text-white"
            onClick={handleChangePassword}
          >
            ثبت رمز عبور
          </button>
        </div>
        {passwordChanged && (
          <p className="text-center text-green-600">
            رمز عبور با موفقیت تغییر کرد!
          </p>
        )}
      </div>
    </div>
  );
};

export default ChangePass;
