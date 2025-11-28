import './styles/main.scss'
import { useState } from 'react';
import FormularioTarea from './components/molecules/FormularioTarea';
import ListaTareas from './components/organisms/ListaTareas';

function App() {
  const [tareas, setTareas] = useState([
    { id: 1, texto: "Tarea 1", completada: false },
    { id: 2, texto: "Tarea 2", completada: false },
    { id: 3, texto: "Tarea 3", completada: false }
  ]);

  const agregarTarea = (texto) => {
    const nuevaTarea = {
      id: Date.now(),
      texto,
      completada: false
    };
    setTareas([...tareas, nuevaTarea]);
  };

  const toggleTarea = (id) => {
    setTareas(tareas.map(t =>
      t.id === id ? { ...t, completada: !t.completada } : t
    ));
  };

  const eliminarTarea = (id) => {
    const nuevasTareas = tareas.filter(t => t.id !== id);
    setTareas(nuevasTareas);
  };

  return (
    <div className="centrado-pagina">
      <h1>Lista de Tareas de Perla</h1>
      <div>
        <FormularioTarea onAdd={agregarTarea} />
        <ListaTareas
          tareas={tareas}
          onToggle={toggleTarea}
          onDelete={eliminarTarea}
        />
      </div>
    </div>
  );
}

export default App
