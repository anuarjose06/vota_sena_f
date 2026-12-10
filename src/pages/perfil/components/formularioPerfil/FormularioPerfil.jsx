import "./formularioPerfil.css";

function FormularioPerfil({
  campos, usuario, editando, mensaje, onCambiarDato, onCancelar, onGuardar
}) {
  return (
    <form onSubmit={onGuardar}>
      <div className="perfil-formulario">
        {campos.map((campo) => (
          <div className="perfil-campo" key={campo.nombre}>
            <label htmlFor={campo.nombre}>
              {campo.etiqueta}
            </label>

            {editando && campo.editable ? (
              <input
                id={campo.nombre}
                type={campo.tipo}
                name={campo.nombre}
                value={usuario[campo.nombre]}
                onChange={onCambiarDato}
                placeholder="Ingresa tu información"
              />
            ) : (
              <p className="perfil-valor">
                {usuario[campo.nombre] || "No registrado"}
              </p>
            )}
          </div>
        ))}

      </div>

      {mensaje && (
        <p className="perfil-mensaje">
          {mensaje}
        </p>
      )}

      {editando && (
        <div className="perfil-acciones">
          <button
            type="submit"
            className="perfil-btn-principal"
          >
            Guardar cambios
          </button>
          <button
            type="button"
            className="perfil-btn-secundario"
            onClick={onCancelar}
          >
            Cancelar
          </button>
        </div>
      )}
    </form>
  );
}

export default FormularioPerfil;