import { useFavorites } from "../context/FavoritesContext";
import Card from "../components/Card";

const Favoritos = () => {
  const { favorites } = useFavorites();

  return (
    <div>
      <h2>Favoritos</h2>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {favorites.length > 0 ? (
          favorites.map((item) => <Card key={item.id} item={item} />)
        ) : (
          <p>Nenhum favorito ainda.</p>
        )}
      </div>
    </div>
  );
};

export default Favoritos;
