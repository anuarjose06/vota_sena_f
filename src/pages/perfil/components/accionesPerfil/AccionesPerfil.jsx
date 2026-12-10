import "./accionesPerfil.css";

function AccionesPerfil({ onEditar, onAbrirModalContrasena }) {
  return (
    <div className="perfil-botones">
      <button
        type="button"
        className="perfil-btn-principal"
        onClick={onEditar}
      >
        Actualizar información
      </button>

      <button
        type="button"
        className="perfil-btn-secundario"
        onClick={onAbrirModalContrasena}
      >
        Cambiar contraseña
      </button>
    </div>
  );
}

export default AccionesPerfil;