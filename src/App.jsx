import { useState } from 'react';
import { motion } from 'framer-motion';

function App() {
  const [pokemon, setPokemon] = useState(null);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchPokemon = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${query.toLowerCase()}`);
      if (!res.ok) throw new Error('Pokémon not found');
      const data = await res.json();
      setPokemon(data);
    } catch (err) {
      setError(err.message);
      setPokemon(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8 flex flex-col items-center">
      <h1 className="text-4xl font-bold mb-6 text-indigo-600">Pokémon Finder</h1>
      
      <form onSubmit={fetchPokemon} className="mb-8">
        <input 
          className="p-2 border rounded-l-lg outline-none text-gray-800"
          placeholder="Enter name (e.g. pikachu)"
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className="bg-indigo-600 text-white p-2 px-4 rounded-r-lg hover:bg-indigo-700">Search</button>
      </form>

      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {pokemon && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }} 
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-6 rounded-xl shadow-lg w-64 text-center"
        >
          <img src={pokemon.sprites.front_default} alt={pokemon.name} className="w-32 h-32 mx-auto" />
          <h2 id='char-title' className="text-2xl capitalize font-semibold text-gray-700">{pokemon.name}</h2>
          <p className="text-gray-600">Type: {pokemon.types[0].type.name}</p>
        </motion.div>
      )}
    </div>
  );
}

export default App;