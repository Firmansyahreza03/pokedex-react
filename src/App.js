import React, { useState, useEffect } from 'react';
import axios from 'axios';
import PokedexList from './components/PokedexList';
import './App.css';
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom';
import PokemonDetail from './components/PokemonDetail';

function App() {
  const [pokemonList, setPokemonList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPokemon = async () => {
      try {
        const response = await axios.get('https://pokeapi.co/api/v2/pokemon?limit=151');
        const data = response.data.results;

        const pokemonWithDetails = await Promise.all(
          data.map(async (pokemon) => {
            try {
            const pokemonDetail = await axios.get(pokemon.url);
            return {
              name: pokemon.name,
              id: pokemonDetail.data.id,
              types: pokemonDetail.data.types.map(type => type.type.name),
              image: pokemonDetail.data.sprites.other['official-artwork'].front_default,
            };
            } catch (error) {
              console.error("Error fetching details for", pokemon.name, error);
              return null;
            }
          })
        );
        const validPokemon = pokemonWithDetails.filter(p => p !== null);  
        setPokemonList(validPokemon);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoading(false);
      }
    };

    fetchPokemon();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!pokemonList || pokemonList.length === 0) {
    return <div>No Pokémon data available.</div>;
  }

  return (
    <BrowserRouter>
      <div className="App">
        <Routes>
          <Route path="/" element={<PokedexList pokemonList={pokemonList} />} />
          <Route path="/pokemon/:id" element={<PokemonDetail />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;