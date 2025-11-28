import React from 'react';
import Checkbox from '../atoms/Checkbox';
import Icono from '../atoms/Icono';
import tacho from '../../assets/tacho.png';

const ItemTarea = ({ tarea, onToggle, onDelete }) => {
    return (
        <div className="recuadro">
            <Checkbox
                className="checkbox-tarea"
                checked={tarea.completada}
                onChange={() => onToggle(tarea.id)}
            />
            <span
                style={{
                    flex: 1,
                    marginLeft: '8px',
                    textDecoration: tarea.completada ? 'line-through' : 'none',
                    color: tarea.completada ? '#888' : 'inherit',
                    transition: 'color 0.2s'
                }}
            >
                {tarea.texto}
            </span>
            <Icono
                src={tacho}
                alt="Eliminar"
                className="icono-tacho"
                onClick={() => onDelete(tarea.id)}
            />
        </div>
    );
};

export default ItemTarea;
