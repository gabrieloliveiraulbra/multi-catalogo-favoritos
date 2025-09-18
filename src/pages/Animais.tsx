import Card from "../components/Card";
import dados from "../../public/data/dados.json";
import type { Animal } from "../types";

const Animais = () => {
  const animais: Animal[] = dados.animais;

  return (
    <div>
      <h2>Animais</h2>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {animais.map((animal) => (
          <Card key={animal.id} item={animal} />
        ))}
      </div>
    </div>
  );
};

export default Animais;
