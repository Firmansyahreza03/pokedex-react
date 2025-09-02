import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import './PokemonDetail.css';

const PokemonDetail = () => {
    const { id } = useParams();
    const [pokemon, setPokemon] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('about');

    useEffect(() => {
        const fetchPokemonDetails = async () => {
            if (!id) {
                setLoading(false);
                return;
            }
            try {
                const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${id}`);
                setPokemon(response.data);
            } catch (error) {
                console.error("Error fetching details:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchPokemonDetails();
    }, [id]);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (!pokemon) {
        return <div>Pokemon not found.</div>;
    }

    const { name, types, sprites, height, weight, abilities, stats } = pokemon;
    const mainType = types[0].type.name;
    const heightInMeters = height / 10;
    const heightInFeetInches = (() => {
        const meters = height / 10;
        const totalInches = meters * 39.3701;
        const feet = Math.floor(totalInches / 12);
        const inches = Math.round(totalInches % 12);
        return `${feet}' ${inches}"`;
    })();
    const weightInPounds = ((weight / 10) * 2.2046226218).toFixed(2);
    const weightInKg = (weight / 10).toFixed(2);

    const pokemonTypes = types.map(t => t.type.name);

    return (
        <div className={`pokemon-detail-page type-${mainType}`}>
            <div className="pokemon-header">
                <div className="pokemon-info">
                    <h1 className="pokemon-name-detail">{name}</h1>
                    <div className="pokemon-types-detail">
                        {pokemonTypes.map(type => (
                            <span key={type} className={`pokemon-type-detail type-${type}`}>
                                {type}
                            </span>
                        ))}
                    </div>
                </div>
                <span className="pokemon-id-detail">#{String(id).padStart(3, '0')}</span>

                <img 
                    src={sprites.other['official-artwork'].front_default} 
                    alt={name} 
                    className="pokemon-image-detail"
                />
            </div>

            <div className="detail-card">
                <div className="tab-container">
                    <button 
                        onClick={() => setActiveTab('about')}
                        className={activeTab === 'about' ? 'active' : ''}>
                        About
                    </button>
                    <button 
                        onClick={() => setActiveTab('base-stats')}
                        className={activeTab === 'base-stats' ? 'active' : ''}>
                        Base Stats
                    </button>
                    <button>Evolution</button>
                    <button>Moves</button>
                </div>

                <div className="tab-content">
                    {activeTab === 'about' && (
                        <div className="about-section">
                            <div className="about-item">
                                <span className="about-label">Height</span>
                                <span className="about-value">{`${heightInFeetInches} (${heightInMeters} m)`}</span>
                            </div>
                            <div className="about-item">
                                <span className="about-label">Weight</span>
                                <span className="about-value">{`${weightInPounds} lbs (${weightInKg} kg)`}</span>
                            </div>
                            <div className="about-item">
                                <span className="about-label">Abilities</span>
                                <span className="about-value">{abilities.map(a => a.ability.name).join(', ')}</span>
                            </div>
                        </div>
                    )}
                    {activeTab === 'base-stats' && (
                        <div className="stats-section">
                            {stats.map((s, index) => (
                                <div key={index} className="stat-item">
                                    <span className="stat-name">{ 
                                            s.stat.name === 'hp' ? 'HP' :
                                            s.stat.name === 'attack' ? 'Attack' :
                                            s.stat.name === 'defense' ? 'Defense' :
                                            s.stat.name === 'special-attack' ? 'Sp. Atk' :
                                            s.stat.name === 'special-defense' ? 'Sp. Def' :
                                            s.stat.name === 'speed' ? 'Speed' : ''
                                        }:</span>
                                    <span className="stat-value">{s.base_stat}</span>
                                    <div className="stat-bar-container">
                                        <div 
                                            className={`stat-bar${s.base_stat < 50 ? ' low' : ' high'}`}
                                            style={{ width: `${Math.min(s.base_stat, 100)}%` }}
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PokemonDetail;