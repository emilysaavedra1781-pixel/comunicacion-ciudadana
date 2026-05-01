import React, { useState } from "react";

import Navbar from "../components/Navbar";
import PanicButton from "../components/PanicButton";
import MapView from "../components/MapView";
import ContactList from "../components/ContactList";
import BottomNav from "../components/BottomNav";

function Home() {
  const [vista, setVista] = useState("inicio");

  return (
    <>
      <Navbar />

      <div className="text-center mt-4" style={{ marginLeft: "130px", paddingBottom: "80px" }}>
        <h1>Home</h1>

        {/* CONTENIDO */}
        {vista === "inicio" && (
          <>
            <h2>🚨 Botón de Pánico</h2>
            <PanicButton />
          </>
        )}

        {vista === "mapa" && (
          <>
            <h2>📍 Mapa</h2>
            <MapView />
          </>
        )}

        {vista === "contactos" && (
          <>
            <h2>📞 Contactos</h2>
            <ContactList />
          </>
        )}
      </div>

      {/* MENÚ ABAJO */}
      <BottomNav setVista={setVista} />
    </>
  );
}

export default Home;