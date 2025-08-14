import React, { Component } from 'react';
import Album from './Album';

class Resultado extends Component {
    mostrar = () => {

        const alb = this.props.alb;

        if (alb.length === 0) return null;

        console.log(alb);

        return (
            <React.Fragment>
               <div className="col-md-12 p-6 row"> 
                {alb.map(album => (
                    <Album
                    key={album.collectionId}
                    Album={album}
                    />
                ))}
                </div>
            </React.Fragment>
        )
    }

    render() {
        return (
<React.Fragment>   
    {this.mostrar()}    
</React.Fragment>
    
);

    }
  }

  export default Resultado;
