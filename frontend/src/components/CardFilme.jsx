import Estrelas from "./Estrelas.jsx";
import Badge from "./Badge.jsx";

export default function CardFilme({ filme, aoEditar, aoRemover }) {
  return (
    <article className="card">
      <img src={filme.poster} alt={filme.titulo} />
      <div className="card-info">
        <h2 className="titulo">{filme.titulo}</h2>
        <div className="card-inner">
          <div>
            <span className="ano">{filme.ano}</span>
            {" • "}
            <span className="genero">{filme.genero}</span>
          </div>
          <p className="nota">
            Nota: <Estrelas nota={filme.nota} />
          </p>
          <Badge status={filme.status} />
        </div>
        <div className="card-actions">
          <button className="btn-editar" onClick={() => aoEditar(filme)}>
            Editar
          </button>
          <button className="btn-remover" onClick={() => aoRemover(filme.id)}>
            Remover
          </button>
        </div>
      </div>
    </article>
  );
}
