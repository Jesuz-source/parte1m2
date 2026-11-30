import { useEffect, useState } from "react";
import Formulario from "./components/Formulario";
import Lista from "./components/Lista";
import Resumo from "./components/Resumo";
import "./App.css";

const API = "http://127.0.0.1:8000/api/albuns/";

export default function App() {
  const [albuns, setAlbuns] = useState([]);
  const [resumo, setResumo] = useState(null);
  const [busca, setBusca] = useState("");
  const [erro, setErro] = useState("");

  const carregarDados = () => {
    fetch(API).then(res => res.json()).then(setAlbuns);
    fetch(API + "resumo/").then(res => res.json()).then(setResumo);
  };

  useEffect(() => {
    carregarDados();
  }, []);

  const cadastrar = (dados) => {
    fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...dados,
        ano: Number(dados.ano),
        avaliacao: Number(dados.avaliacao)
      })
    }).then(res => {
      if (!res.ok) {
        return res.json().then(data => { throw new Error(data.erro); });
      }
      setErro(""); // Limpa o erro ao dar sucesso
      carregarDados(); // Recarrega lista e resumo
    })
    .catch(err => setErro(err.message));
  };

  return (
    <div className="pagina">
      <h1>Minha Coleção de Álbuns</h1>
      <Resumo resumo={resumo} />
      
      <Formulario onCadastrado={cadastrar} erroBackend={erro} />
      
      <input 
        placeholder="Buscar pelo título..." 
        value={busca} 
        onChange={e => setBusca(e.target.value)} 
        style={{ marginTop: "20px", width: "100%", padding: "8px" }}
      />
      
      <Lista albuns={albuns} busca={busca} />
    </div>
  );
}