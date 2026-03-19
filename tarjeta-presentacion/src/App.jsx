import Tarjeta from "./components/Tarjeta/Tarjeta";

function App() {
  return (
    <div>
      <h1>Bienvenido, tus tarjetas de presentación</h1>

      <div className="grilla">
        <Tarjeta
          nombre="Ana García"
          profesion="Diseñadora UX"
          imagen="https://i.pravatar.cc/150?img=47"
          descripcion="Apasionada por crear experiencias digitales centradas en el usuario."
        />

        <Tarjeta
          nombre="Carlos López"
          profesion="Desarrollador Full Stack"
          imagen="https://i.pravatar.cc/150?img=12"
          descripcion="Amante del código limpio y las buenas prácticas de desarrollo."
        />

        <Tarjeta
          nombre="María Torres"
          profesion="Data Scientist"
          imagen="https://i.pravatar.cc/150?img=32"
          descripcion="Transformando datos en decisiones inteligentes con Python y ML."
        />
      </div>
    </div>
  );
}

export default App;