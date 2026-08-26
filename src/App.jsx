import Boton from './components/boton';
import MensajeClase from './components/MensajeClase';

function Saludo() {
  return <h2>Hola soy un componente interne!</h2>;
}

function App() {
  return (
    <div>
      <h1> Mi aplicacion simple</h1>
      {/* Usamos el interno*/}
      <Saludo/>
      {/* Renderizado del de funcion externo (dentro de components/) */}
    <Boton/>
  {/* Renderizado del de clase externo (dentro de components/)*/}
  <MensajeClase/>
    </div>
  );
}

export default App;