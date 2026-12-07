import { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";

import menusPorRol from "../data/menus.js";

import Sidebar from "../components/Sidebar/Sidebar.jsx";
import HeaderTop from "../components/header/Header.jsx";
// import menuBienestar from "../components/Sidebar/menus/MenuBienestar.jsx";

import "./appLayout.css";

const USUARIOS = {
        nombre: "consuelo casas",
        rol: "Bienestar"
    }


function AppLayout() {
    const menuActual = menusPorRol[USUARIOS.rol] || [];
    const [menuOpen, setMenuOpen] = useState(false);

    const toggleMenu = () => {
        console.log("Toggling menu");
        setMenuOpen((prev) => !prev);
    };

    const cerrarMenu = () => {
        setMenuOpen(false);
    };

    const handleKeyDown = (event) => {
        if (event.key === "Escape") {
            cerrarMenu();
        }
    };

    useEffect(() => {
        document.addEventListener("keydown", handleKeyDown);
        return () => {
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    return (
        <div className="app-layout">
            <Sidebar
                menuOpen={menuOpen}
                onNavigate={cerrarMenu}
                links={menuActual}
            />
            <div className="app-layout-main">
                <HeaderTop
                    menuOpen={menuOpen}
                    toggleMenu={toggleMenu}
                    userName={USUARIOS.nombre}
                    userRole={USUARIOS.rol}
                />
                <main>
                    <section className="app-layout-content">
                        <Outlet />
                    </section>
                </main>
            </div>
        </div>
    );
}

export default AppLayout;