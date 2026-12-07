import { useState } from "react"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
    faDownload,
    faCalendarDays,
    faUsers,
    faLocationDot,
    faBookOpen
} from "@fortawesome/free-solid-svg-icons"

import SelectorCentro from "../../../components/selectorCentro/SelectorCentro"

import "./pasoFicha.css"

const fichasTemporales = [
    {
        id: 1,
        numeroFicha: "2934567",
        programa: "Análisis y Desarrollo de Software",
        jornada: "Diurna",
        centro: "CIDE - Soacha",
        sede: "Soacha",
        fechaInicio: "09/02/2026",
        fechaFin: "10/12/2027",
        aprendices: 28,
        estado: "En formación"
    },
    {
        id: 2,
        numeroFicha: "2934588",
        programa: "Animación Digital",
        jornada: "Nocturna",
        centro: "CIDE - Soacha",
        sede: "Soacha",
        fechaInicio: "15/03/2026",
        fechaFin: "15/12/2027",
        aprendices: 25,
        estado: "En formación"
    },
    {
        id: 3,
        numeroFicha: "2934601",
        programa: "Producción Multimedia",
        jornada: "Diurna",
        centro: "CIDE - Soacha",
        sede: "Bogotá",
        fechaInicio: "01/02/2026",
        fechaFin: "01/12/2027",
        aprendices: 30,
        estado: "En formación"
    }
]

function PasoFicha({ datos, actualizarDatos, avanzarPaso }) {
    const [error, setError] = useState("")
    const ficha = datos || {}

    const tipoRegistro = ficha.tipoRegistro || "existente"

    // Actualiza un campo sin perder los demás datos
    const actualizarCampo = (campo, valor) => {
        actualizarDatos({
            ...ficha,
            [campo]: valor
        })
    }

    const fichasFiltradas = fichasTemporales.filter((item) =>
        item.numeroFicha.includes(ficha.numeroBusqueda || "")
    )

    const seleccionarFicha = (fichaSeleccionada) => {
        actualizarCampo("fichaSeleccionada", fichaSeleccionada)
        setError("")
    }

    const cambiarTipoRegistro = (tipo) => {
        actualizarDatos({
            ...ficha,
            tipoRegistro: tipo
        })
        setError("")
    }

    const manejarContinuar = () => {

        if (tipoRegistro === "existente") {

            if (!ficha.fichaSeleccionada) {
                setError("Debes seleccionar una ficha para continuar")
                return
            }

        } else {

            if (!ficha.numeroFicha?.trim()) {
                setError("Debes ingresar el número de ficha")
                return
            }

            if (!ficha.jornada || !ficha.programa?.trim()) {
                setError("Completa la jornada y el programa de formación")
                return
            }

            if (!ficha.centro || !ficha.sede?.trim()) {
                setError("Selecciona el centro e ingresa la sede")
                return
            }

            if (!ficha.fechaInicio || !ficha.fechaFin) {
                setError("Debes ingresar las fechas de inicio y fin")
                return
            }

            if (ficha.fechaFin <= ficha.fechaInicio) {
                setError("La fecha de finalización debe ser posterior a la de inicio")
                return
            }
        }

        setError("")
        avanzarPaso()
    }

    return (
        <div className="paso-ficha">
            <div className="paso-ficha-encabezado">
                <h4>Paso 1 de 3 · Plantillas y ficha</h4>
            </div>
            <section className="descargar-plantilla">
                <div>
                    <strong>Descargar plantilla</strong>
                    <p>Plantilla disponible para descargar</p>
                </div>
                <div>
                    <a
                        href="/ruta/a/la/plantilla.xlsx"
                        download
                        className="descargar-plantilla-enlace"
                    >
                        <FontAwesomeIcon icon={faDownload} />
                        Descargar plantilla
                    </a>
                </div>
            </section>
            <div>
                <strong>¿A qué ficha pertenece los aprendices que vas a registrar?</strong>
            </div>

            <section className="opciones-tipo-ficha">
                <div className={`opcion-tipo-ficha ${tipoRegistro === "existente" ? "opcion-activa" : ""}`}>
                    <input
                        type="radio"
                        name="tipoRegistro"
                        value="existente"
                        checked={tipoRegistro === "existente"}
                        onChange={() => cambiarTipoRegistro("existente")}
                    />
                    <strong>Usar una ficha existente</strong>
                    <p>Buscar por número de ficha</p>
                </div>
                <div className={`opcion-tipo-ficha ${tipoRegistro === "nueva" ? "opcion-activa" : ""}`}>
                    <input
                        type="radio"
                        name="tipoRegistro"
                        value="nueva"
                        checked={tipoRegistro === "nueva"}
                        onChange={() => cambiarTipoRegistro("nueva")}
                    />
                    <strong>Crear ficha nueva</strong>
                    <p>Completa los datos de la nueva ficha</p>
                </div>
            </section>


            {tipoRegistro === "existente" && (
                <section className="contenido-ficha-existente">
                    <div className="campo-buscar-ficha">
                        <label>Busca por número de ficha</label>
                        <input
                            type="text"
                            value={ficha.numeroFicha || ""}
                            onChange={(evento) =>
                                actualizarCampo("numeroFicha", evento.target.value)
                            }
                            placeholder="Ej. 2923456"
                        />
                    </div>
                    <div className="lista-fichas">
                        {fichasFiltradas.length > 0 ? (
                            fichasFiltradas.map((item) => (
                                <label key={item.id}
                                    className={`tarjeta-ficha ${ficha.fichaSeleccionada === item.id ? "ficha-seleccionada" : ""}`}
                                >
                                    <input
                                        type="radio"
                                        name="fichaSeleccionada"
                                        value={item.id}
                                        checked={ficha.fichaSeleccionada?.id === item.id}
                                        onChange={() => seleccionarFicha(item)}

                                    />
                                    <div className="contenido-tarjeta-ficha">
                                        <strong>{item.numeroFicha} · {item.programa}</strong>
                                        <p>
                                            {item.jornada} · {item.centro} · {item.sede}
                                        </p>
                                        {ficha.fichaSeleccionada?.id === item.id && (
                                            <div className="detalles-ficha">
                                                <div>
                                                    <span>Jornada</span>
                                                    <strong>{item.jornada}</strong>
                                                </div>
                                                <div>
                                                    <span><FontAwesomeIcon icon={faLocationDot} /> Centro</span>
                                                    <strong>{item.centro}</strong>
                                                </div>
                                                <div>
                                                    <span><FontAwesomeIcon icon={faLocationDot} /> Sede</span>
                                                    <strong>{item.sede}</strong>
                                                </div>
                                                <div>
                                                    <span><FontAwesomeIcon icon={faCalendarDays} /> Fecha de inicio</span>
                                                    <strong>{item.fechaInicio}</strong>
                                                </div>
                                                <div>
                                                    <span><FontAwesomeIcon icon={faCalendarDays} /> Fecha de finalización</span>
                                                    <strong>{item.fechaFin}</strong>
                                                </div>
                                                <div>
                                                    <span><FontAwesomeIcon icon={faUsers} /> aprendices actuales</span>
                                                    <strong>{item.aprendices}</strong>
                                                </div>
                                                <div>
                                                    <span><FontAwesomeIcon icon={faBookO} /> Estado</span>
                                                    <strong>{item.estado}</strong>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </label>
                            ))
                        ) : (
                            <div>
                                <span className="sin-resultado">No resultados disponibles segun los criterios de búsqueda</span>
                            </div>
                        )}
                    </div>
                    <div className="mensaje-informativo">
                        <p>
                            Los aprendices del archivo se agregarán a esta ficha.
                            Los datos de la ficha no se modificarán.
                        </p>
                    </div>
                </section>
            )}

            {/* vista ficha nueva */}

            {tipoRegistro === 'nueva' && (
                <section className="formulario-ficha-nueva">
                    <div className="campo-ficha">
                        <label>
                            Número de ficha
                        </label>
                        <input
                            id="numero-ficha"
                            type="text"
                            value={ficha.numeroFicha || ""}
                            onChange={(evento) =>
                                actualizarCampo("numeroFicha", evento.target.value)
                            }
                            placeholder="Ej. 2934567"
                        />
                    </div>
                    <div className="campo-ficha">
                        <label>
                            Jornada
                        </label>
                        <select
                            id="jornada-ficha"
                            value={ficha.jornada || ""}
                            onChange={(evento) =>
                                actualizarCampo("jornada", evento.target.value)
                            }
                        >
                            <option value="">Selecciona una jornada</option>
                            <option value="Diurna">Diurna</option>
                            <option value="Mixta">Mixta</option>
                            <option value="Virtual">Virtual</option>
                        </select>
                    </div>
                    <div className="programa-de-formacion">
                        <label>
                            Programa de formación
                        </label>

                        <input
                            id="programa-ficha"
                            type="text"
                            value={ficha.programa || ""}
                            onChange={(evento) =>
                                actualizarCampo("programa", evento.target.value)
                            }
                            placeholder="Ingresa el programa de formación"
                        />
                    </div>
                    <div>
                        <SelectorCentro
                            value={ficha.centro || ""}
                            onChange={(valor) =>
                                actualizarCampo("centro", valor)
                            }
                        />
                    </div>
                    <div className="campo-ficha">
                        <label>
                            Sede
                        </label>

                        <input
                            id="sede-ficha"
                            type="text"
                            value={ficha.sede || ""}
                            onChange={(evento) =>
                                actualizarCampo("sede", evento.target.value)
                            }
                            placeholder="Ingresa la sede"
                        />
                    </div>
                    <div className="campo-ficha">
                        <label>
                            Fecha de inicio
                        </label>

                        <input
                            id="fecha-inicio"
                            type="date"
                            value={ficha.fechaInicio || ""}
                            onChange={(evento) =>
                                actualizarCampo("fechaInicio", evento.target.value)
                            }
                        />
                    </div>
                    <div className="campo-ficha">
                        <label>
                            Fecha de fin
                        </label>

                        <input
                            id="fecha-fin"
                            type="date"
                            value={ficha.fechaFin || ""}
                            min={ficha.fechaInicio || undefined}
                            onChange={(evento) =>
                                actualizarCampo("fechaFin", evento.target.value)
                            }
                        />
                    </div>
                    <div className="mensaje-informativo campo-ficha-completo">
                        <p>Verificaremos que el número de ficha no exista y que
                            la fecha de fin sea posterior a la de inicio.
                            La ficha se creará al finalizar el proceso.
                        </p>
                    </div>

                </section>
            )}

            {error && (
                <p className="error-paso-ficha">
                    {error}
                </p>
            )}
            <div className="acciones-paso-ficha">
                <button
                    type="button"
                    className="btn-continuar-ficha"
                    onClick={manejarContinuar}
                >
                    Continuar
                    <span>→</span>
                </button>
            </div>
        </div>
    )
}

export default PasoFicha
