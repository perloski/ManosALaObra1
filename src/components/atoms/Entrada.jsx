import React from 'react';

const Entrada = ({ type = 'text', placeholder, className, value, onChange }) => {
    return (
        <input
            type={type}
            placeholder={placeholder}
            className={className}
            value={value}
            onChange={onChange}
        />
    );
};

export default Entrada;
