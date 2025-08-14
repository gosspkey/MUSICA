import Buscar from './componentes/Buscar';
import React, { Component } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Resultado from './componentes/Resultado';
import Header from './componentes/Header';
import Inicio from './componentes/Inicio';
import './App.css';

class App extends Component {

  state = {
    termino: '',
    alb: []
  }

  consultaAPI = () => {
    const url = `https://itunes.apple.com/search?term=${this.state.termino}&limit=20&media=music&entity=album`;
    fetch(url)
      .then(respuesta => respuesta.json())
      .then(resultado => this.setState({ alb: resultado.results }))
  }

  Busqueda = (termino) => {
    this.setState({ termino },
      () => {
        this.consultaAPI();
      }
    );
    console.log(termino);
  }

  render() {
    return (
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/inicio" element={<Inicio />} />
          <Route
            path="/buscar"
            element={
              <div className="jumbotron">
                <div className="lead text-center mt-2">
                  <h1>Catalogo</h1>
                  <h3>
                    <small class="text-body-secondary">Encuentra la música que desees aqui</small>
                  </h3>
                  <Buscar Busqueda={this.Busqueda} />
                </div>
                <Resultado
                  alb={this.state.alb}
                  termino={this.state.termino}
                />
              </div>
            }
          />
          <Route
            path="/"
            element={<Inicio />}
          />
        </Routes>
      </BrowserRouter>
    );
  }
}

export default App;