{/*este componente solo pinta una carta de personaje, con nombre status y 
    un boton de like o delete dependiendo de en que lista esta */}


    const Character = ({ character, isLiked, onLike, onDelete }) => {
        return (
          <div className="character-card">
            <h3>{character.name}</h3>
            <p>{character.status}</p>
      
            {/* Botón Like / Liked */}
            <button onClick={() => onLike(character.id)}>
              {isLiked ? "Liked ❤️" : "Like ♡"}
            </button>
      
            {/* Botón Delete (solo si el padre lo manda) */}
            {onDelete && (
              <button onClick={() => onDelete(character.id)}>
                Delete
              </button>
            )}
          </div>
        )
      }

    export default Character
      