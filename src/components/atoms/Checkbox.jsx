import React from 'react';

const Casilla = ({ checked, onChange, className }) => {
    return (
        <input
            type="checkbox"
            className={className}
            checked={checked}
            onChange={onChange}
        />
    );
};

export default Casilla;
