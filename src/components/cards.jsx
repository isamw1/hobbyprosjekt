import { useState } from "react";
import "./cards.css";

function CabinImage({ cabin }) {
  const [hasImageError, setHasImageError] = useState(false);
  const imageUrl = (cabin.image_url || cabin.image || "").trim();
  const canShowImage = imageUrl && !imageUrl.startsWith("blob:") && !hasImageError;

  if (!canShowImage) {
    return <div className="cabin-card-placeholder">Ingen bilde</div>;
  }

  return (
    <img
      src={imageUrl}
      alt={cabin.name}
      onError={() => setHasImageError(true)}
    />
  );
}

function Cards({ cabins, onSelectCabin, onAddCabin }) {
  return (
    <><div className="cards">
          {cabins.map((cabin) => (
              <button
                  key={cabin.id}
                  className="cabin-card"
                  onClick={() => onSelectCabin(cabin)}
              >
                  <CabinImage cabin={cabin} />
                  <h3>{cabin.name}</h3>
                  <p>{cabin.description}</p>
              </button>
          ))}
      </div><div className="add-cabin">
              <button onClick={onAddCabin}>Legg til hytte</button>
          </div></>
  );
}

export default Cards;
