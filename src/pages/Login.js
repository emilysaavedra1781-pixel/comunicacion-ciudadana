import React from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  return (
    <div className="container text-center mt-5">
      <h1>Login</h1>

      <button 
        className="btn btn-primary mt-3"
        onClick={() => navigate("/home")}
      >
        Ir a Home
      </button>

      <br />

      <button 
        className="btn btn-success mt-3"
        onClick={() => navigate("/register")}
      >
        Ir a Register
      </button>
    </div>
  );
}

export default Login;