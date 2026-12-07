import { useNavigate } from "react-router-dom"


import TarjetaGlobal from "../../../components/tarjetaGlobal/Tarjetaglobal"
import SelectorCentro from "../components/selectorCentro/SelectorCentro"
import SubirFoto from "../components/subirFoto/SubirFoto"

import "./registrarAprendiz.css"

function RegistrarAprendiz() {
    const navigate = useNavigate()
   


    return (

        <div className="main-content-registrar">
            <section className="from-register">
                <div>
                    <TarjetaGlobal
                        titulo={'Datos Personales Del Aprendiz'}
                        descripcion={'Información Personal Básica Del Estudiante'}
                    >
                        <form>
                            <div className="foto-upload-container">
                                <SubirFoto onFotoSeleccionada={(archivo) => setFotoAprendiz(archivo)} />
                            </div>
                            <div>
                                <label>Primer Nombre</label>
                                <input type="text" required placeholder="Primer Nombre" />
                            </div>
                            <div>
                                <label>Segundo Nombre</label>
                                <input type="text" required placeholder="Segundo Nombre" />
                            </div>
                            <div>
                                <label>Primer Apellido</label>
                                <input type="text" required placeholder="Primer Apellido" />
                            </div>
                            <div>
                                <label>Segundo Apellido</label>
                                <input type="text" required placeholder="Segundo Apellido" />
                            </div>
                            <div>
                                <label>Seleccione Tipo De Documento</label>
                                <select name="tipoDocumento" id="tipo-documento" defaultValue="" required>
                                    <option value="" disabled>Seleccione un tipo de documento</option>
                                    <option value="cc">Cédula de Ciudadanía</option>
                                    <option value="ti">Tarjeta de Identidad</option>
                                    <option value="ce">Cédula de Extranjería</option>
                                    <option value="pp">Permiso Especial de Permanencia</option>
                                    <option value="pr">Permiso Por Protección Temporal</option>
                                </select>
                            </div>
                            <div>
                                <label>Correo Personal</label>
                                <input type="text" required placeholder="Ingrese Correo Personal" />
                            </div>
                            <div>
                                <label>Correo Institucional</label>
                                <input type="text" required placeholder="Ingrese Correo Institucional" />
                            </div>
                            <div>
                                <label>Numero de Ficha</label>
                                <input type="text" required placeholder="Ingrese Numero de Ficha" />
                            </div>
                            <div>
                                <label>Direccion</label>
                                <input type="text" required placeholder="Ingrese Direccion" />
                            </div>
                            <div>
                                <label>Celular</label>
                                <input type="text" required placeholder="Ingrese Numero Celular" />
                            </div>
                            <div>
                                <SelectorCentro />
                            </div>
                            <div className="boton-guardar-cancelar">
                                <div>
                                    <button className="boton-submit">Registrar</button>
                                </div>
                                <div>
                                    <button className="boton-reset">Limpiar</button>
                                </div>
                            </div>
                        </form>
                    </TarjetaGlobal>

                </div>
            </section>
        </div>

    )
}

export default RegistrarAprendiz