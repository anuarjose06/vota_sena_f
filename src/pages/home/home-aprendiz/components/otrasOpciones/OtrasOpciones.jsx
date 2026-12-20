import TarjetaGlobal from "../../../../../components/tarjetaGlobal/Tarjetaglobal.jsx";
import "./otrasOpciones.css";

const OPCIONES_RAPIDAS = [
  {
    id: "guia",
    titulo: "Guía paso a paso para votar",
    descripcion: "Instrucciones sencillas para completar tu voto."
  },
  {
    id: "faq",
    titulo: "Preguntas frecuentes",
    descripcion: "Resuelve dudas del sistema de votación."
  },
  {
    id: "soporte",
    titulo: "Soporte de bienestar al aprendiz",
    descripcion:
      "Reportar problemas o inconsistencias en tu voto. Si encuentras algún error en tu información o en el proceso de votación, por favor comunícate con Bienestar al aprendiz."
  }
];

function OtrasOpciones({ onSeleccionarOpcion }) {
  return (
    <TarjetaGlobal
      titulo="Otras opciones"
      descripcion="Accesos rápidos relacionados con tu participación."
    >
      <div className="opciones-lista">
        {OPCIONES_RAPIDAS.map((opcion) => (
          <button
            key={opcion.id}
            type="button"
            className="opciones-item"
            onClick={() => onSeleccionarOpcion(opcion.titulo)}
          >
            <div>
              <h4>{opcion.titulo}</h4>
              <p>{opcion.descripcion}</p>
            </div>
            <span className="opciones-flecha">→</span>
          </button>
        ))}
      </div>
    </TarjetaGlobal>
  );
}

export default OtrasOpciones;