import Card from "../components/Card";
import dados from "../../public/data/dados.json";
import type { Livro } from "../types/index";

const Livros = () => {
    const Livros: Livro[] = dados.livros;

  return (
    <div>
      <h2>Livros</h2>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {Livros.map((Livros) => (
          <Card key={Livros.id} item={Livros} />
        ))}
      </div>
    </div>
  );
};

export default Livros;
