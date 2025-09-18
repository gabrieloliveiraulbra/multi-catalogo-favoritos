import type { DataItem } from "../types";
import { useFavorites } from "../context/FavoritesContext";

interface CardProps {
  item: DataItem;
}

const Card = ({ item }: CardProps) => {
  const { favorites, addFavorite, removeFavorite } = useFavorites();

  const isFavorited = favorites.some((fav) => fav.id === item.id);

  const handleClick = () => {
    isFavorited ? removeFavorite(item.id) : addFavorite(item);
  };

  // Determinar imagem dinamicamente
  const imageUrl =
    "imagem" in item ? item.imagem : "capa" in item ? item.capa : "foto" in item ? item.foto : "";

  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "1rem",
        margin: "0.5rem",
        width: "200px",
        textAlign: "center",
      }}
    >
      <img src={imageUrl} alt="item" style={{ width: "100%", borderRadius: "4px" }} />
      {"nome" in item && <h3>{item.nome}</h3>}
      {"titulo" in item && <h3>{item.titulo}</h3>}
      {"especie" in item && <p>{item.especie}</p>}
      {"autor" in item && <p>{item.autor} ({item.ano})</p>}
      {"area" in item && <p>{item.area}</p>}
      <button
        onClick={handleClick}
        style={{
          marginTop: "0.5rem",
          padding: "0.3rem 0.5rem",
          borderRadius: "4px",
          border: "none",
          cursor: "pointer",
          backgroundColor: isFavorited ? "#ff6961" : "#77dd77",
          color: "white",
        }}
      >
        {isFavorited ? "Remover" : "Favorito"}
      </button>
    </div>
  );
};

export default Card;
