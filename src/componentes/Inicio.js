import React from "react";
import Contenido from "./contenido";
import "../App.css";

const Inicio = () => {
  const albums = [
    { titulo: "Future Nostalgia", artista: "Dua Lipa", imagen: "img/fn.jpg" },
    { titulo: "The Rise and Fall of a Midwest Princess", artista: "Chapell Roan", imagen: "img/mp.jpg" },
    { titulo: "Midnights", artista: "Taylor Swift", imagen: "img/ts.jpg" },
    { titulo: "Sawayama", artista: "Rina Sawayama", imagen: "img/sw.jpg" },
    { titulo: "Sour", artista: "Olivia Rodrigo", imagen: "img/or.jpg" },
    { titulo: "Thank u, next", artista: "Ariana Grande", imagen: "img/ag.jpg" },
    { titulo: "GNX", artista: "Kendrick Lamar", imagen: "img/gnx.jpg" },
    { titulo: "Planet Her", artista: "Doja Cat", imagen: "img/dc.jpg" },
    { titulo: "YHLQMDLG", artista: "Bad Bunny", imagen: "img/bb.jpg" },
    { titulo: "WHEN WE ALL FALL ASLEEP, WHERE DO WE GO?", artista: "Billie Eilish", imagen: "img/bew.jpg" },
  ];

  const reviews = [
    { titulo: "Future Nostalgia", reseña: "El segundo álbum de Dua Lipa, lanzado en 2020, fusiona pop y disco con influencias retro, ofreciendo un sonido vibrante y nostálgico" },
    { titulo: "The Rise and Fall of a Midwest Princess", reseña: "El debut de Chappell Roan, lanzado en 2023, es un álbum pop con letras audaces y una energía teatral que explora identidad y amor" },
    { titulo: "Midnights", reseña: "Taylor Swift presenta un álbum conceptual sobre noches de insomnio, con un sonido electropop y letras introspectivas sobre amor, ansiedad y autodescubrimiento" },
    { titulo: "Sawayama", reseña: "El debut de Rina Sawayama, lanzado en 2020, mezcla pop, rock y R&B con influencias de los 2000, explorando identidad y familia" },
    { titulo: "Sour", reseña: "Olivia Rodrigo combina pop alternativo y pop punk en su álbum debut de 2021, con letras sobre desamor y juventud que resonaron con la generación Z" },
    { titulo: "Thank u, next", reseña: "Ariana Grande ofrece un álbum de pop y R&B con tintes de trap, reflejando su crecimiento personal y emocional tras experiencias difíciles" },
    { titulo: "GNX", reseña: "Kendrick Lamar regresa en 2024 con un álbum de hip-hop de la costa oeste, explorando identidad y rivalidades, con una producción innovadora" },
    { titulo: "Planet Her", reseña: "Doja Cat crea un universo sonoro con pop, hip-hop y R&B en su tercer álbum de 2021, con temas sobre feminidad y poder" },
    { titulo: "YHLQMDLG", reseña: "Bad Bunny celebra el reguetón clásico en su álbum de 2020, con un sonido vibrante y colaboraciones que rinden homenaje al género" },
    { titulo: "WHEN WE ALL FALL ASLEEP, WHERE DO WE GO?", reseña: "Billie Eilish redefine el pop con su debut de 2019, fusionando electropop y avant-pop con letras oscuras y atmosféricas" },
  ];

  return (
    <div className="App">
      <h1>Descubre nueva música</h1>
      <div className="album-list">
        {albums.map((album, index) => {
          const reviewObj = reviews.find(r => r.titulo === album.titulo);
          return (
            <Contenido
              key={index}
              {...album}
              reseña={reviewObj ? reviewObj.reseña : "Sin reseña disponible"}
            />
          );
        })}
      </div>
    </div>
  );
};

export default Inicio;