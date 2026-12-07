import "./indicadorPaso.css"

function IndicadorPaso({ pasoActual }) {

    const pasos = [
        { id: 1, titulo: "Ficha" },
        { id: 2, titulo: "Archivo" },
        { id: 3, titulo: "Validación" }
    ]

    return (
        <div className="indicador-pasos">
            {pasos.map((paso, index) => (
                <div
                    className="indicador-pasos-item"
                    key={paso.id}
                >
                    <div className="indicador-pasos-contenido">
                        <div
                            className={`indicador-pasos-numero ${
                                pasoActual === paso.id
                                    ? "activo"
                                    : pasoActual > paso.id
                                        ? "completado"
                                        : "pendiente"
                            }`}
                        >
                            {pasoActual > paso.id ? "✓" : paso.id}
                        </div>

                        <span
                            className={`indicador-pasos-titulo ${
                                pasoActual === paso.id ? "activo" : ""
                            }`}
                        >
                            {paso.titulo}
                        </span>
                    </div>

                    {index < pasos.length - 1 && (
                        <div
                            className={`indicador-pasos-linea ${
                                pasoActual > paso.id ? "completado" : ""
                            }`}
                        />
                    )}
                </div>
            ))}
        </div>
    )
}

export default IndicadorPaso
