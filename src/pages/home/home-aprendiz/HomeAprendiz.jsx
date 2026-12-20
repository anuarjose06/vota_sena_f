import { useState } from "react";
import HeaderTop from "../../../components/Header/Header.jsx";
import Sidebar from "../../../components/Sidebar/Sidebar.jsx";
import Banner from "../../../components/baner/Banner.jsx";
import menuAprendiz from "../../../components/Sidebar/menus/MenuAprendiz.jsx";

import TarjetaVotacion from "./components/tarjetaVotacion/TarjetaVotacion.jsx";
import TarjetaParticipacion from "./components/tarjetaParticipacion/TarjetaParticipacion.jsx";
import OtrasOpciones from "./components/otrasOpciones/OtrasOpciones.jsx";

import "./homeAprendiz.css";

export function HomeAprendiz({ userName = "Anuar Contreras" }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [aviso, setAviso] = useState("");

  const cerrarMenu = () => setMenuOpen(false);

  const irAVotar = () => {
    setAviso("El módulo de votación aún no está conectado.");
  };

  const abrirOpcion = (opcion) => {
    setAviso(`La sección "${opcion}" estará disponible pronto.`);
  };

  return (
    <div className="aprendiz-container">
      <Sidebar
        menuOpen={menuOpen}
        onNavigate={cerrarMenu}
        links={menuAprendiz}
      />

      <div className="aprendiz-column">
        <HeaderTop
          userName={userName}
          menuOpen={menuOpen}
          toggleMenu={() => setMenuOpen((prev) => !prev)}
          userRole="Aprendiz"
          subtitle="SENA - Panel del Aprendiz"
        />

        <main className="main-content">
          <Banner
            titulo1={`Hola, ${userName}`}
            descripcion="Desde aquí puedes ir a votar, ver cómo va la votación y revisar tu perfil."
          />

          <div className="contenedor-tarjeta">
            <div className="aprendiz-grid-superior">
              <TarjetaVotacion
                estadoProceso="Votación abierta"
                fechaCierre="30 de octubre"
                horaCierre="5:00 p. m."
                estadoAprendiz="Pendiente"
                puedeVotar={true}
                aviso={aviso}
                onIngresarVotacion={irAVotar}
              />

              <TarjetaParticipacion
                participacionActual={70}
                metaParticipacion={80}
                elecciones={[
                  {
                    id: 1,
                    titulo: "Representante de voceros",
                    detalle: "Período 2026 – Jornada diurna",
                    estado: "Abierta"
                  },
                  {
                    id: 2,
                    titulo: "Representante de aprendices",
                    detalle: "Período 2026 – Jornada diurna",
                    estado: "Próxima"
                  }
                ]}
              />
            </div>

            <OtrasOpciones onSeleccionarOpcion={abrirOpcion} />
          </div>
        </main>
      </div>
    </div>
  );
}

export default HomeAprendiz;