import React from 'react';
import ItemTarea from '../molecules/ItemTarea';

const ListaTareas = ({ tareas, onToggle, onDelete }) => {
    return (
        <div>
            <h2 style={{ textAlign: 'center' }}>Mis tareas</h2>
            {tareas.length === 0 ? (
                <div className="recuadro" style={{ color: 'lightblue', justifyContent: 'center' }}>
                    Escribe una tarea para agregarla aquí
                </div>
            ) : (
                tareas.map((tarea) => (
                    <ItemTarea
                        key={tarea.id}
                        tarea={tarea}
                        onToggle={onToggle}
                        onDelete={onDelete}
                    />
                ))
            )}
        </div>
    );
};

export default ListaTareas;
