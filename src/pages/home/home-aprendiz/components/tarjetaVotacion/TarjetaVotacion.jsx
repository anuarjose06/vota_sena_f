import TarjetaGlobal from "../../../../../components/tarjetaGlobal/Tarjetaglobal.jsx";
import "./tarjetaVotacion.css";

function TarjetaVotacion({
    estadoProceso = "Votación abierta",
    fechaCierre = "30 de octubre",
    horaCierre = "5:00 p. m.",
    estadoAprendiz = "Pendiente",
    puedeVotar = true,
    aviso = "",
    onIngresarVotacion
}) {
    return (
        <TarjetaGlobal
            titulo="Ir a votar"
            descripcion="Tienes un proceso de votación activo. Recuerda que solo puedes votar una vez."
        >
            <div className="votacion-fechas">
                <div className="votacion-dato">
                    <p>Fecha límite</p>
                    <h4>{fechaCierre}</h4>
                </div>

                <div className="votacion-dato">
                    <p>Hora de cierre</p>
                    <h4>{horaCierre}</h4>
                </div>
            </div>

            <div className="votacion-estado">
                <p>Tu estado</p>
                <h4>{estadoAprendiz}</h4>
            </div>

            <div className="boton-guardar-cancelar votacion-acciones">
                <button
                    type="button"
                    className="boton-submit"
                    disabled={!puedeVotar}
                    onClick={onIngresarVotacion}
                >
                    Ingresar al proceso de votación
                </button>
            </div>

            {/* {aviso && <p className="votacion-aviso">{aviso}</p>} */}
        </TarjetaGlobal>
    );
}

export default TarjetaVotacion;