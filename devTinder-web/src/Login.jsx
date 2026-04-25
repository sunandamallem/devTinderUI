import React, { useState } from "react";
import axios from "axios";

const Login = () => {
  const [emailId, setEmailId] = useState("rahulk@gmail.com");
  const [password, setPassword] = useState("Rahul@1234");

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        "http://localhost:7777/login",
        {
          emailId,
          password,
        },
        {
          withCredentials: true,
        },
      );
    } catch (err) {}
  };
  return (
    <div className="flex justify-center my-10">
      <div className="card bg-base-200 w-96 shadow-sm">
        <div className="card-body">
          <h2 className="card-title justify-center">Login</h2>
          <div className="form-control w-full max-w-xs py-4">
            <fieldset className="fieldset pb-6">
              <legend className="fieldset-legend ">Email ID</legend>
              <input
                type="text"
                value={emailId}
                onChange={(e) => setEmailId(e.target.value)}
                className="input  w-full max-w-xs py-3"
                placeholder="Enter EmailID"
              />
              {emailId}
            </fieldset>
            <fieldset className="fieldset ">
              <legend className="fieldset-legend ">Password</legend>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input  w-full max-w-xs"
                placeholder="Enter Password"
              />
            </fieldset>
          </div>
          <div className="card-actions justify-center">
            <button className="btn btn-primary" onClick={handleLogin}>
              Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
