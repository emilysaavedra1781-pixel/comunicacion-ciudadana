import React from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  return (
    <div className="text-center mt-5">
      <h1>Register</h1>

      <button 
        className="btn btn-success mt-3"
        onClick={() => navigate("/")}
      >
        Volver a Login
      </button>
    </div>
  );
}

export default Register;