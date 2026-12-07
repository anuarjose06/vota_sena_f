function TarjetaGlobal({ titulo, descripcion, children }) {
  return (
    <section className="bw-card">
      {(titulo || descripcion) && (
        <div className="bw-card-cabecera">
          <div>
            {titulo && <h3>{titulo}</h3>}
            {descripcion && <p>{descripcion}</p>}
          </div>
        </div>
      )}
      {children}
    </section>
  );
}

export default TarjetaGlobal;
