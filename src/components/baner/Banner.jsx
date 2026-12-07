
import "./banner.css";

function Banner({ titulo1, titulo2, descripcion }) {
    return (
        <section className="banner">
            <h1>{titulo1}</h1>
            {titulo2 && <h2>{titulo2}</h2>}
            <p>{descripcion}</p>
        </section>
    );
}

export default Banner;
