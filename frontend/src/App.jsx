import { useEffect, useState } from "react";
import { listar, criar, atualizar, remover } from "./api.js";
import Header from "./components/Header.jsx";
import Filtros from "./components/Filtros.jsx";
import ListaFilmes from "./components/ListaFilmes.jsx";
import ModalFilme from "./components/ModalFilme.jsx";

const CHAVE_FILTROS = "cinetrack:filtros";

function lerFiltros() {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE_FILTROS));
    if (!salvo || typeof salvo !== "object") {
      return { busca: "", status: "todos" };
    }
    return {
      busca: typeof salvo.busca === "string" ? salvo.busca : "",
      status: typeof salvo.status === "string" ? salvo.status : "todos",
    };
  } catch {
    return { busca: "", status: "todos" };
  }
}

export default function App() {
  const [filmes, setFilmes] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
  const [status, setStatus] = useState(() => lerFiltros().status);
  const [busca, setBusca] = useState(() => lerFiltros().busca);
  const [editando, setEditando] = useState(null);

  useEffect(() => {
    listar()
      .then((dados) => setFilmes(dados))
      .catch((erro) => setErro(erro.message))
      .finally(() => setCarregando(false));
  }, []);

  useEffect(() => {
    localStorage.setItem(
      CHAVE_FILTROS,
      JSON.stringify({ busca, status })
    );
  }, [busca, status]);

  useEffect(() => {
    document.title = `CineTrack (${filmes.length})`;
  }, [filmes.length]);

  const visiveis = filmes
    .filter((filme) => status === "todos" || filme.status === status)
    .filter((filme) =>
      filme.titulo.toLowerCase().includes(busca.toLowerCase())
    );

  async function salvar(filme) {
    try {
      if (filme.id) {
        const at = await atualizar(filme.id, filme);
        setFilmes((fs) => fs.map((f) => (f.id === at.id ? at : f)));
      } else {
        const novo = await criar(filme);
        setFilmes((fs) => [...fs, novo]);
      }
      setEditando(null);
    } catch (erro) {
      alert(erro.message);
    }
  }

  async function removerFilme(id) {
    if (!confirm("Remover este filme?")) return;
    try {
      await remover(id);
      setFilmes((fs) => fs.filter((f) => f.id !== id));
    } catch (erro) {
      alert(erro.message);
    }
  }

  let conteudo;
  if (carregando) {
    conteudo = <p>Carregando...</p>;
  } else if (erro) {
    conteudo = <p className="erro">Erro: {erro}</p>;
  } else {
    conteudo = (
      <ListaFilmes
        filmes={visiveis}
        aoEditar={setEditando}
        aoRemover={removerFilme}
      />
    );
  }

  return (
    <>
      <Header
        busca={busca}
        aoBuscar={setBusca}
        aoAdicionar={() => setEditando({})}
      />
      <Filtros ativo={status} aoMudar={setStatus} />
      <p>
        Exibindo {visiveis.length} de {filmes.length} filmes
      </p>
      <main>{conteudo}</main>
      {editando !== null && (
        <ModalFilme
          filme={editando}
          aoSalvar={salvar}
          aoFechar={() => setEditando(null)}
        />
      )}
    </>
  );
}
