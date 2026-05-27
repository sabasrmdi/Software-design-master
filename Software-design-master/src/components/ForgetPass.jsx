import React, { useState } from "react";
import usersData from "../Models/userData.json"; // Import the JSON file

const ForgetPass = () => {
  const [inputValues, setInputValues] = useState(["", "", "", "", ""]);
  const [verificationCode, setVerificationCode] = useState("");
  const [userNumber, setUserNumber] = useState("");
  const [isCodeSent, setIsCodeSent] = useState(false);

  const handleChange = (index, value) => {
    const updatedValues = [...inputValues];
    updatedValues[index] = value;

    setInputValues(updatedValues);
  };

  const renderInputs = () => {
    const inputs = [];

    for (let i = 0; i < 5; i++) {
      inputs.push(
        <input
          className="w-[30px] mt-12 mx-4 h-[30px] text-center rounded-md border border-slate-400"
          key={i}
          maxLength={1} // Restrict input length to 1
          value={inputValues[i]} // Set value from state
          onChange={(e) => handleChange(i, e.target.value)} // Pass index and value
          type="text"
        />
      );
    }
    return inputs;
  };

  const handleNumberSubmit = (e) => {
    e.preventDefault();

    // Find the user with the provided number
    const user = usersData.find((userData) => userData.num === userNumber);

    if (user) {
      // Generate a random 5-digit code
      const generatedCode = Math.floor(10000 + Math.random() * 90000);
      console.log(generatedCode);
      setVerificationCode(generatedCode.toString());
      setIsCodeSent(true);
    } else {
      // Handle case where the provided number is not in the user data
      alert("User not found. Please enter a valid number.");
    }
  };

  const handleVerificationSubmit = (e) => {
    e.preventDefault();

    // Combine the individual input values to form the entered code
    const enteredCode = inputValues.join("");
    console.log(enteredCode);
    console.log(inputValues);
    // Check if the entered code matches the generated code
    if (enteredCode === verificationCode.toString()) {
      // Code is correct, you can proceed with the next steps
      alert("Verification successful. Proceed with password reset.");
    } else {
      // Incorrect code, display an error message
      alert("Incorrect verification code. Please try again.");
      // Clear the input values
      setInputValues(["", "", "", "", ""]); // Reset all input values to empty strings
    }
  };
  return (
    <div className="h-full w-full ">
      <div className="flex-col pt-6 mx-auto justify-center items-center w-[500px] h-[500px] bg-white rounded-3xl mt-24">
        <h1 className="text-center mt-20 text-2xl">فراموشی رمز عبور</h1>
        <div className="text-center ">
          {!isCodeSent ? (
            <form onSubmit={handleNumberSubmit}>
              <input
                type="text"
                className="border border-slate-400 p-4 text-end h-12 rounded-xl m-12 w-[350px]"
                placeholder="ایمیل یا شماره خود را وارد کنید"
                onChange={(e) => setUserNumber(e.target.value)}
              />
              <button className="hover:border-blue-700 text-center bg-purple-120 w-[190px] text-white h-[40px] rounded-md">
                بازیابی رمز عبور
              </button>
            </form>
          ) : (
            <>
              <h1 className="text-center mt-16">کد تایید را وارد کنید</h1>
              <form onSubmit={handleVerificationSubmit}>
                {renderInputs()}
                <div className="text-center mt-20">
                  <button className="w-[190px] rounded-md text-white bg-purple-120 p-2 h-10 ">
                    <a href="/change-password">تایید و ادامه</a>
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ForgetPass;
