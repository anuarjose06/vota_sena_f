import { createBrowserRouter } from "react-router-dom"
import AppLayout from "../layouts/AppLayout.jsx"
import RegistroMasivo from "../pages/registrarAprendiz/registroMasivo/RegistroMasivo.jsx"
// import opcionesRegistro from "../data/opcionesRegistro.js"
import GestionAprendiz from "../pages/registrarAprendiz/GestionAprendiz.jsx"


// paginas sin Layout
import SplashScreen from "../pages/splashScreen/SplashScreen.jsx"
import Login from "../pages/login/Login.jsx"
import RecoverPassword from "../pages/recoverPassword/RecoverPassword.jsx"

// paginas internas con Layout 
import HomeBienestar from "../pages/home/home-Bienestar/HomeBienestar.jsx"
import RegistrarAprendiz from "../pages/registrarAprendiz/registrarUnoAUno/RegistrarAprendiz.jsx"
import EstadosYpermisos from "../pages/registrarAprendiz/estadosYpermisos/EstadoYpermisos.jsx"
import Perfil from "../pages/perfil/Perfil.jsx"

const router = createBrowserRouter([
  {
    path: "/",
    element: <SplashScreen />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/recover-password",
    element: <RecoverPassword />,
  },
  {
    path: "/perfil",
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <Perfil />,
      },
    ],
  },
  {
    path: "/Bienestar",
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <HomeBienestar />,
      },
      {
        path: "aprendices",
        element: <GestionAprendiz />,
        children: [
          {
            index: true,
            element: <RegistrarAprendiz />,
          },
          {
            path: "registro-masivo",
            element: <RegistroMasivo />,
          },
          {
            path: "estados-permisos",
            element: <EstadosYpermisos />,
          }
        ]
      },
    ],
  },
])
export default router

