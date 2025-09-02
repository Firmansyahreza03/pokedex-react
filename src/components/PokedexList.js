import React from 'react';
import PokedexCard from './PokedexCard';
import './PokedexList.css';

const PokedexList = ({ pokemonList }) => {
    
    return (
        <div className="pokedex-list">
        {pokemonList.map((pokemon) => (
            <PokedexCard key={pokemon.id} pokemon={pokemon} />
        ))}
        </div>
    );
};

export default PokedexList;