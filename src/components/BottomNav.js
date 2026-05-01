import React from "react";

function BottomNav({ setVista }) {
  return (
    <div
      className="d-flex flex-column bg-light p-3"
      style={{
        width: "120px",
        position: "fixed",
        top: "56px",
        left: 0,
        height: "calc(100% - 56px)"
      }}
    >
      <button className="btn btn-outline-primary mb-2" onClick={() => setVista("inicio")}>
        Inicio
      </button>

      <button className="btn btn-outline-success mb-2" onClick={() => setVista("mapa")}>
        Mapa
      </button>

      <button className="btn btn-outline-warning" onClick={() => setVista("contactos")}>
        Contactos
      </button>
    </div>
  );
}

export default BottomNav;