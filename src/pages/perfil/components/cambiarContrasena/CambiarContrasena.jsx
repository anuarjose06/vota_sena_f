import { useState } from "react";
import "./cambiarContrasena.css";

const CAMPOS_CONTRASENA = [
  { name: "actual", label: "Contraseña actual", placeholder: "Ingresa tu contraseña actual" },
  { name: "nueva", label: "Nueva contraseña", placeholder: "Ingresa tu nueva contraseña" },
  { name: "confirmar", label: "Confirmar nueva contraseña", placeholder: "Confirma tu nueva contraseña" }
];

const VACIO = { actual: "", nueva: "", confirmar: "" };

function CambiarContrasena({ onCerrar }) {
  const [contrasenas, setContrasenas] = useState(VACIO);
  const [mostrar, setMostrar] = useState(false);
  const [mensaje, setMensaje] = useState("");

  function actualizarCampo(e) {
    const { name, value } = e.target;
    setContrasenas((prev) => ({ ...prev, [name]: value }));
  }

  function cerrarModal() {
    setContrasenas(VACIO);
    setMostrar(false);
    setMensaje("");
    onCerrar();
  }

  function validarFormulario() {
    const { actual, nueva, confirmar } = contrasenas;
    if (!actual || !nueva || !confirmar) return "Completa todos los campos.";
    if (nueva.length < 8) return "La nueva contraseña debe tener mínimo 8 caracteres.";
    if (nueva !== confirmar) return "Las contraseñas no coinciden.";
    return "";
  }

  function guardarContrasena(e) {
    e.preventDefault();
    const error = validarFormulario();
    setMensaje(error || "Contraseña actualizada correctamente.");
  }

  const tipoInput = mostrar ? "text" : "password";

  return (
    <div className="perfil-modal-fondo">
      <div className="perfil-modal">
        <div className="perfil-modal-cabecera">
          <h2>Cambiar contraseña</h2>
        </div>

        <p>Ingresa tu contraseña actual y establece una nueva.</p>

        <form onSubmit={guardarContrasena}>
          <div className="perfil-formulario">
            {CAMPOS_CONTRASENA.map((campo) => (
              <div className="perfil-campo" key={campo.name}>
                <label htmlFor={campo.name}>{campo.label}</label>
                <input
                  id={campo.name}
                  type={tipoInput}
                  name={campo.name}
                  value={contrasenas[campo.name]}
                  onChange={actualizarCampo}
                  placeholder={campo.placeholder}
                />
              </div>
            ))}
          </div>

          <label className="perfil-mostrar-contrasena">
            <input
              type="checkbox"
              checked={mostrar}
              onChange={(e) => setMostrar(e.target.checked)}
            />
            Mostrar contraseñas
          </label>

          {mensaje && <p className="perfil-mensaje">{mensaje}</p>}

          <div className="perfil-acciones">
            <button type="submit" className="perfil-btn-principal">
              Guardar contraseña
            </button>
            <button type="button" className="perfil-btn-secundario" onClick={cerrarModal}>
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CambiarContrasena;