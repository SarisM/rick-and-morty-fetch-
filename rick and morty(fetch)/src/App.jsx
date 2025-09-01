import './App.css'
import { useState } from 'react' 
import CharacterList from './components/CharacterList'
import LikedList from './components/LikedList'

function App() {
  const [characters, setCharacters] = useState([])
  const [likedCharacters, setLikedCharacters] = useState([])
  const [search, setSearch] = useState('')

  // Función para manejar likes
  const handleLike = (id) => {
    if (likedCharacters.includes(id)) {
      setLikedCharacters(likedCharacters.filter(charId => charId !== id))
    } else {
      setLikedCharacters([...likedCharacters, id])
    }
  }

  // Función para buscar personajes en la API
  const handleSearch = () => {
    if (!search.trim()) return; // si está vacío, no buscar
    fetch(`https://rickandmortyapi.com/api/character/?name=${search}`)
      .then((res) => res.json())
      .then((data) => {
        setCharacters(data.results || []) // puede venir undefined si no hay resultados
        console.log("Resultados:", data.results)
      })
      .catch(error => console.error("Error:", error))
  }

  return (
    <>
      <h1>MiniCharacters</h1>
      <h2>Search, like, and collect your favorite characters</h2>

      <div>
        <input 
          type="text" 
          placeholder="Search character" 
          value={search} 
          onChange={(e) => setSearch(e.target.value)} 
        />
        <button onClick={handleSearch}>Search</button>
      </div>
      <h2>Results</h2>
      <CharacterList 
        characters={characters} 
        likedCharacters={likedCharacters} 
        onLike={handleLike}
      />
      <LikedList 
        characters={characters} 
        likedCharacters={likedCharacters} 
       onLike={handleLike}
       onDelete={(id) => setLikedCharacters(likedCharacters.filter(charId => charId !== id))}
      />

    </>
  )
}

export default App
