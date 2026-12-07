
import { useState } from "react"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faFileExcel, faCloudArrowUp, faLock } from "@fortawesome/free-solid-svg-icons"

import "./pasoArchivo.css"

function PasoArchivo({
    datos,
    actualizarDatos,
    configuracion,
    actualizarConfiguracion,
    avanzarPaso,
    retrocederPaso
}) {
    const [error, setError] = useState("")

    const manejarArchivo = (evento) => {
        const archivoSeleccionado = evento.target.files[0]

        if (!archivoSeleccionado) return

        const extensionValida = archivoSeleccionado.name
            .toLowerCase()
            .endsWith(".xlsx")

        if (!extensionValida) {
            setError("Selecciona un archivo con formato .xlsx")
            actualizarDatos(null)
            evento.target.value = ""
            return
        }

        setError("")
        actualizarDatos(archivoSeleccionado)
    }

    const manejarContinuar = () => {
        if (!datos) {
            setError("Debes seleccionar un archivo Excel para continuar")
            return
        }

        if (
            configuracion.tipoContraseña === "Personalizada" &&
            !configuracion.contraseñaTemporal.trim()
        ) {
            setError("Debes ingresar la contraseña temporal")
            return
        }

        setError("")
        avanzarPaso()
    }

    return (
        <div className="paso-archivo">

            <div className="paso-archivo-encabezado">
                <h2>Cargar archivo de aprendices</h2>
                <p>
                    Selecciona el archivo Excel que contiene la información
                    de los aprendices que deseas registrar.
                </p>
            </div>

            <div className="archivo-seleccion">

                <label htmlFor="archivo-excel" className="archivo-zona">
                    <FontAwesomeIcon
                        icon={datos ? faFileExcel : faCloudArrowUp}
                        className="archivo-icono"
                    />

                    <span className="archivo-texto">
                        {datos ? datos.name : "Selecciona tu archivo Excel"}
                    </span>

                    <span className="archivo-ayuda">
                        {datos
                            ? "Archivo seleccionado correctamente"
                            : "Haz clic aquí para buscar el archivo en tu equipo"}
                    </span>

                    <span className="archivo-formato">
                        Formato permitido: .xlsx
                    </span>

                    <input
                        id="archivo-excel"
                        type="file"
                        accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                        onChange={manejarArchivo}
                    />
                </label>

            </div>

            <div className="configuracion-contraseña">

                <div className="configuracion-contraseña-titulo">
                    <FontAwesomeIcon icon={faLock} />
                    <h3>Configurar contraseña inicial</h3>
                </div>

                <p>
                    Define la contraseña que tendrán inicialmente
                    los aprendices registrados mediante este archivo.
                </p>

                <label htmlFor="tipo-contraseña">
                    Tipo de contraseña
                </label>

                <select
                    id="tipo-contraseña"
                    value={configuracion.tipoContraseña}
                    onChange={(evento) => {
                        actualizarConfiguracion(
                            "tipoContraseña",
                            evento.target.value
                        )

                        if (evento.target.value === "AprendizSena") {
                            actualizarConfiguracion("contraseñaTemporal", "")
                        }
                    }}
                >
                    <option value="AprendizSena">
                        Contraseña predeterminada
                    </option>
                    <option value="Personalizada">
                        Contraseña personalizada
                    </option>
                </select>

                {configuracion.tipoContraseña === "Personalizada" && (
                    <div className="campo-contraseña">
                        <label htmlFor="contraseña-temporal">
                            Contraseña temporal
                        </label>

                        <input
                            id="contraseña-temporal"
                            type="password"
                            value={configuracion.contraseñaTemporal}
                            onChange={(evento) =>
                                actualizarConfiguracion(
                                    "contraseñaTemporal",
                                    evento.target.value
                                )
                            }
                            placeholder="Escribe la contraseña inicial"
                        />
                    </div>
                )}

            </div>

            {error && (
                <p className="paso-archivo-error">
                    {error}
                </p>
            )}

            <div className="paso-archivo-botones">
                <button
                    type="button"
                    className="btn-archivo-secundario"
                    onClick={retrocederPaso}
                >
                    Anterior
                </button>

                <button
                    type="button"
                    className="btn-archivo-principal"
                    onClick={manejarContinuar}
                >
                    Continuar
                </button>
            </div>

        </div>
    )
}

export default PasoArchivo
