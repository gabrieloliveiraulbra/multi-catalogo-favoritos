import Card from "../components/Card";
import dados from "../../public/data/dados.json";
import type { Pessoa } from "../types/index";

const Pessoas = () => {
  const pessoas: Pessoa[] = dados.pessoas;

  return (
    <div>
      <h2>Pessoas</h2>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {pessoas.map((pessoa) => (
          <Card key={pessoa.id} item={pessoa} />
        ))}
      </div>
    </div>
  );
};

export default Pessoas;
