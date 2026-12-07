import { useState } from "react"

import IndicadorPaso from "./components/indicadorPasos/IndicadorPaso"
import PasoFicha from "./components/pasoFicha/PasoFicha"
import PasoArchivo from "./components/pasoArchivo/PasoArchivo";
import PasoValidacion from "./components/pasoValidacion/PasoValidacion";
import TarjetaGlobal from "../../../components/tarjetaGlobal/Tarjetaglobal"

import "./registroMasivo.css"


function RegistroMasivo() {
    const [pasoActual, setPasoActual] = useState(1)

    const [datosRegistro, setDatosRegistro] = useState({
        ficha: {
            tipoRegistro: "existente",
            numeroBusqueda: "",
            fichaSeleccionada: null,

            numeroFicha: "",
            jornada: "",
            programa: "",
            centro: null,
            sede: null,
            fechaInicio: "",
            fechaFin: ""
        },
        archivo: null,
        configuracion: {
            tipoContraseña: "AprendizSena",
            contraseñaTemporal: ""
        },
        resultados: null
    });

    // Avanza al siguiente paso
    const avanzarPaso = () => {
        setPasoActual((paso) => Math.min(paso + 1, 3));
    };

    // Retrocede al paso anterior
    const retrocederPaso = () => {
        setPasoActual((paso) => Math.max(paso - 1, 1));
    };

    // Acualizar Informacion compartida
    const actualizarDatos = (campo, valor) => {
        setDatosRegistro((datosAnteriores) => ({
            ...datosAnteriores,
            [campo]: valor
        }));
    };

    return (
        <div className="container-registro-masivo">
            <div className="main-content-registro-masivo">
                <TarjetaGlobal>
                    <IndicadorPaso
                        pasoActual={pasoActual}
                    />
                    <section className="contenido-pasos">
                        {pasoActual === 1 && (
                            <PasoFicha
                                datos={datosRegistro.ficha}
                                actualizarDatos={(valor) => actualizarDatos("ficha", valor)}
                                avanzarPaso={avanzarPaso}
                            />
                        )}
                        {pasoActual === 2 && (
                            <PasoArchivo
                                datos={datosRegistro.archivo}
                                actualizarDatos={(valor) => actualizarDatos("archivo", valor)}
                                configuracion={datosRegistro.configuracion}
                                actualizarConfiguracion={(campo, valor) =>
                                    actualizarDatos("configuracion", {
                                        ...datosRegistro.configuracion,
                                        [campo]: valor
                                    })
                                }
                                avanzarPaso={avanzarPaso}
                                retrocederPaso={retrocederPaso}
                            />
                        )}
                        {pasoActual === 3 && (
                            <PasoValidacion
                                datos={datosRegistro}
                                actualizarDatos={(valor) => actualizarDatos("resultados", valor)}
                                retrocederPaso={retrocederPaso}
                            />
                        )}
                    </section>
                </TarjetaGlobal>
            </div>
        </div>
    )
}

export default RegistroMasivo;