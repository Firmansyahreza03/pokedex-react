import React from 'react';
import './PokedexCard.css';
import { Link } from 'react-router-dom';

const PokedexCard = ({ pokemon }) => {
    if (!pokemon) {
        return null;
    }
    
    const { id, name, types, image } = pokemon;
    const typeClasses = types.map(type => `type-${type}`).join(' ');

    return (
        <Link to={`/pokemon/${id}`} className="pokedex-card-link">
            <div className={`pokedex-card ${typeClasses}`}>
                <div className="card-header">
                    <img src={image} alt={name} className="pokemon-image" />
                </div>
                <div className="card-body">
                    <h3 className="pokemon-name">{name}</h3>
                    <div className="pokemon-types">
                    {types.map(type => (
                        <span key={type} className={`pokemon-type type-${type}`}>
                        {type}
                        </span>
                    ))}
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default PokedexCard;