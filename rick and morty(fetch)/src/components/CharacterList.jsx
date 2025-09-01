//este componente pinta una lista de personajes filtrados por el input de busqueda

import Character from "./Character";

const CharacterList = ({ characters, likedCharacters, onLike }) => {
  return (
    <>
      {characters.map((character) => (
        <Character
          key={character.id}
          character={character}
          isLiked={likedCharacters.includes(character.id)} // true o false
          onLike={onLike}
        />
      ))}
    </>
  );
};

export default CharacterList;
