import React from 'react';

const Album = (props) => {
  const { artworkUrl100, collectionName, primaryGenreName, artistName, collectionViewUrl } = props.Album;

  return (
    <div className="col-md-4 col-sm-2 mt-4" align="center">
      <div className="card border-primary mb-3" style={{ maxWidth: '18rem' }}>
        <div className="card-header text-center">{artistName}</div>
        <img
          src={artworkUrl100.replace('100x100bb.jpg', '300x300bb.jpg')}
          alt={collectionName}
          className="card-img-top"
        />
        <div className="card-body text-center">
          <h5 className="card-title">{collectionName}</h5>
          <p className="card-text"> Género: {primaryGenreName}</p>
          <a
            href={collectionViewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm"
          >
            Ver Álbum
          </a>
        </div>
      </div>
    </div>
  );
};

export default Album;
