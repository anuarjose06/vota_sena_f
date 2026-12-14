import "./accionesPerfil.css";

function AccionesPerfil({ onEditar, onAbrirModalContrasena }) {
  return (
    <div className="boton-guardar-cancelar">
      <button
        type="button"
        className="boton-submit"
        onClick={onEditar}
      >
        Actualizar información
      </button>

      <button
        type="button"
        className="boton-reset"
        onClick={onAbrirModalContrasena}
      >
        Cambiar contraseña
      </button>
    </div>
  );
}

export default AccionesPerfil;