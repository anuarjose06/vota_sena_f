import { useState } from "react";
import "./perfil.css";

import TarjetaGlobal from "../../components/tarjetaGlobal/Tarjetaglobal";
import EncabezadoPerfil from "./components/encabezadoPerfil/EncabezadoPerfil";
import FormularioPerfil from "./components/formularioPerfil/FormularioPerfil";
import AccionesPerfil from "./components/accionesPerfil/AccionesPerfil";
import CambiarContrasena from "./components/cambiarContrasena/CambiarContrasena";
import Banner from "../../components/baner/Banner";

/* Esta constante hace con el map para recorrer cada input "FormularioPerfil" */
const CAMPOS_PERFIL = [
  { nombre: "documento", etiqueta: "Número de documento", tipo: "text", editable: false },
  { nombre: "primerNombre", etiqueta: "Primer nombre", tipo: "text", editable: false },
  { nombre: "segundoNombre", etiqueta: "Segundo nombre", tipo: "text", editable: false },
  { nombre: "primerApellido", etiqueta: "Primer apellido", tipo: "text", editable: false },
  { nombre: "segundoApellido", etiqueta: "Segundo apellido", tipo: "text", editable: false },
  { nombre: "ciudad", etiqueta: "Ciudad de residencia", tipo: "text", editable: true },
  { nombre: "direccion", etiqueta: "Dirección", tipo: "text", editable: true },
  { nombre: "telefono", etiqueta: "Teléfono celular", tipo: "tel", editable: true },
  { nombre: "correoInstitucional", etiqueta: "Correo institucional", tipo: "email", editable: true },
  { nombre: "correoPersonal", etiqueta: "Correo personal", tipo: "email", editable: true },
  { nombre: "fechaNacimiento", etiqueta: "Fecha de nacimiento", tipo: "date", editable: false }
];

// Funcion general del perfil, la que envuelve todo
function Perfil() {
  const [editando, setEditando] = useState(false);
  const [modalContrasena, setModalContrasena] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const [foto, setFoto] = useState(null);

  /* Estos son los campos que se llenan en el perfil y cambian, se cambiara por la logica del BackEnd cuando este listo */
  const [usuario, setUsuario] = useState({
    documento: "10234579",
    primerNombre: "Santiago",
    segundoNombre: "Andrés",
    primerApellido: "Gómez",
    segundoApellido: "López",
    ciudad: "Bogotá",
    direccion: "Calle 123 #45-67",
    telefono: "3001234567",
    correoInstitucional: "santiago.gomez@unal.edu.co",
    correoPersonal: "santiago.gomez@gmail.com",
    fechaNacimiento: "1990-01-01"
  });

  const [usuarioOriginal, setUsuarioOriginal] = useState({});

  /* Funcion para cambiar los datos que se puedan editar */
  function cambiarDato(e) {
    const { name, value } = e.target;
    const campoPermitido = CAMPOS_PERFIL.find(
      (campo) => campo.nombre === name && campo.editable
    );

    if (!campoPermitido) return;

    setUsuario((prev) => ({
      ...prev,
      [name]: value
    }));
  }

  // Inicia la edicion de los datos unicos y requeridos 
  function iniciarEdicion() {
    setUsuarioOriginal({ ...usuario });
    setMensaje("");
    setEditando(true);
  }

  // Cancela la anterior accion al estar editando los datos
  function cancelarEdicion() {
    setUsuario({ ...usuarioOriginal });
    setEditando(false);
    setMensaje("");
  }

  // Actualiza los datos cambiados por el usuario
  function actualizarInformacion(e) {
    e.preventDefault();
    setEditando(false);
    setMensaje("Información guardada correctamente.");
  }

  // Selecciona y cambia la imagen del usuario
  function seleccionarFoto(archivo) {
    const lector = new FileReader();

    lector.onload = () => {
      setFoto(lector.result);
    };

    lector.readAsDataURL(archivo);
  }

  return (
    <div className="main-content">
      <Banner
        titulo1="Mi perfil"
        descripcion="Consulta y administra tu información personal."
      />

      <div className="contenedor-tarjeta">
        <div className="perfil-tarjeta">
          <EncabezadoPerfil
            nombre={`${usuario.primerNombre} ${usuario.primerApellido}`}
            descripcion="Información personal de VotaSena"
            estado="Cuenta activa"
            foto={foto}
            onFotoChange={seleccionarFoto}
          />

          <TarjetaGlobal
            titulo="Información personal"
            descripcion="Consulta y administra tus datos personales."
          >
            <FormularioPerfil
              campos={CAMPOS_PERFIL}
              usuario={usuario}
              editando={editando}
              mensaje={mensaje}
              onCambiarDato={cambiarDato}
              onCancelar={cancelarEdicion}
              onGuardar={actualizarInformacion}
            />
            {!editando && (
              <AccionesPerfil
                onEditar={iniciarEdicion}
                onAbrirModalContrasena={() => setModalContrasena(true)}
              />
            )}
          </TarjetaGlobal>
        </div>
      </div>

      {modalContrasena && (
        <CambiarContrasena onCerrar={() => setModalContrasena(false)} />
      )}
    </div>
  );
}

export default Perfil;