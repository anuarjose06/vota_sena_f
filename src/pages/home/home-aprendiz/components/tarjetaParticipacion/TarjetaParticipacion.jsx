import TarjetaGlobal from "../../../../../components/tarjetaGlobal/Tarjetaglobal.jsx";
import "./tarjetaParticipacion.css";

function TarjetaParticipacion({
  participacionActual = 70,
  metaParticipacion = 80,
  elecciones = []
}) {
  return (
    <TarjetaGlobal
      titulo="Cómo va la votación"
      descripcion="Resumen de la participación actual en tu centro."
    >
      <div className="participacion-cabecera">
        <p>Participación actual</p>
        <h4>Meta: {metaParticipacion}%</h4>
      </div>

      <div className="participacion-barra">
        <span style={{ width: `${participacionActual}%` }} />
      </div>

      <p className="participacion-texto">
        {participacionActual}% de los aprendices ha votado.
      </p>

      <div className="participacion-lista">
        {elecciones.map((eleccion) => (
          <div key={eleccion.id} className="participacion-item">
            <div>
              <h4>{eleccion.titulo}</h4>
              <p>{eleccion.detalle}</p>
            </div>
            <span
              className={`participacion-badge ${
                eleccion.estado === "Abierta" ? "abierta" : "proxima"
              }`}
            >
              {eleccion.estado}
            </span>
          </div>
        ))}
      </div>
    </TarjetaGlobal>
  );
}

export default TarjetaParticipacion;