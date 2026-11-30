import { useState } from "react";

export default function Formulario({ onCadastrado, erroBackend }) {
  const [titulo, setTitulo] = useState("");
  const [artista, setArtista] = useState("");
  const [ano, setAno] = useState("");
  const [avaliacao, setAvaliacao] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onCadastrado({ titulo, artista, ano, avaliacao });
    // Limpa apenas se não der erro (isso será gerenciado pelo componente pai)
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Título" value={titulo} onChange={e => setTitulo(e.target.value)} required />
      <input placeholder="Artista" value={artista} onChange={e => setArtista(e.target.value)} required />
      <input type="number" placeholder="Ano" value={ano} onChange={e => setAno(e.target.value)} required />
      <input type="number" step="0.1" placeholder="Avaliação (0-10)" value={avaliacao} onChange={e => setAvaliacao(e.target.value)} required />
      
      {erroBackend && <p style={{ color: "red", fontWeight: "bold" }}>{erroBackend}</p>}
      
      <button type="submit">Cadastrar</button>
    </form>
  );
}