import React, { useState } from 'react';
import Entrada from '../atoms/Entrada';
import Boton from '../atoms/Boton';

const FormularioTarea = ({ onAdd }) => {
    const [texto, setTexto] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (texto.trim()) {
            onAdd(texto);
            setTexto('');
        }
    };

    return (
        <form className="formulario-tarea" onSubmit={handleSubmit}>
            <Entrada
                type="text"
                placeholder="Nueva tarea"
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
            />
            <Boton>ADD</Boton>
        </form>
    );
};

export default FormularioTarea;
