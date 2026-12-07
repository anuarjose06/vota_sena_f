import { Outlet, useNavigate } from "react-router-dom";
import { useState } from "react"

import opcionesRegistro from "../../data/opcionesRegistro"
import BotonCambio from "./components/botonCambio/BotonCambio"
import Banner from "../../components/baner/Banner"

function GestionAprendiz() {
    const navigate = useNavigate()

    const [activeId, setActiveId] = useState({ id: 1 });

    const handleClick = (opcion) => {
        setActiveId({ id: opcion.id });
        navigate(opcion.ruta);
    };

    return (
        <div className="main-content">
            {opcionesRegistro.find((opcion) => opcion.id === activeId?.id) && (
                <Banner 
                    key={activeId?.id}
                    titulo1={opcionesRegistro.find((opcion) => opcion.id === activeId?.id).titulo}
                    descripcion={opcionesRegistro.find((opcion) => opcion.id === activeId?.id).descripcion}
                />
            )}
            <section className="boton">
                <div className="boton-cambio-section">
                    {opcionesRegistro.map((opcion) => (
                        <BotonCambio
                            key={opcion.id}
                            texto={opcion.texto}
                            isActive={opcion.id === activeId?.id} 
                            onClick={() => handleClick(opcion)}
                        />
                    ))}
                </div>
            </section>
            <div>
                <Outlet />
            </div>
        </div>
    );
}

export default GestionAprendiz;