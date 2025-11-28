import React from 'react';

const Icono = ({ src, alt, className, onClick }) => {
    return (
        <img
            src={src}
            alt={alt}
            className={className}
            onClick={onClick}
        />
    );
};

export default Icono;
