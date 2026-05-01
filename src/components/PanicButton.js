import React from "react";

function PanicButton() {

  const handleClick = () => {
    alert("ALERTA");
  };

  return (
    <div className="text-center">
      <button className="btn btn-danger" onClick={handleClick}>
        SOS
      </button>
    </div>
  );
}

export default PanicButton;