function Contenido({ titulo, artista, imagen, reseña }) {
  return (
    <div className="album-flip">
      <div className="album-flip-inner">
        <div className="album-flip-front album">
          <img src={imagen} alt={titulo} className="album-cover" />
          <h2>{titulo}</h2>
          <h3>{artista}</h3>
        </div>
        <div className="album-flip-back album">
          <h2>Reseña</h2>
          <p>{reseña}</p>
        </div>
      </div>
    </div>
  );
}

export default Contenido;