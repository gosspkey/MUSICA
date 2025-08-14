import React, { Component } from 'react';

class Buscar extends Component {

    buscarRef = React.createRef();

    obtenerDatos = (e) => {

    e.preventDefault();
    const termino = this.buscarRef.current.value;
    this.props.Busqueda(termino);
    }

render() {
    return (
        <form onSubmit={this.obtenerDatos} className="col-md-8 offset-md-2">

<div className="row mt-4">
 <div className="form-group col-md-8">
   <input ref={this.buscarRef} type="search" className="form-control me-sm-2" placeholder="¿Qué buscas?"/>
 </div>

 <div className="form-group col-md-4">
    <input type="submit" className=' btn btn-light' value="Buscar" />
 </div>
</div>
        </form>
    );
}
}
export default Buscar;