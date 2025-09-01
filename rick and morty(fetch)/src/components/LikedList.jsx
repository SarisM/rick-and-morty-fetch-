import Character from "./Character"

const LikedList = ({ characters, likedCharacters, onLike, onDelete }) => {
  // Filtramos solo los que están en favoritos
  const liked = characters.filter(c => likedCharacters.includes(c.id))

  return (
    <div className="liked-list">
      <h2>Liked Characters</h2>
      {liked.length === 0 ? (
        <p>No tienes personajes favoritos aún.</p>
      ) : (
        liked.map((character) => (
          <Character
            key={character.id}
            character={character}
            isLiked={true}        // 👈 Siempre true aquí
            onLike={onLike}       // 👈 Permite quitar el like
            onDelete={onDelete}   // 👈 Si quieres un botón delete separado
          />
        ))
      )}
    </div>
  )
}

export default LikedList
