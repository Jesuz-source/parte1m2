export default function Lista({ albuns, busca }) {
  const filtrados = albuns.filter(a => 
    a.titulo.toLowerCase().includes(busca.toLowerCase())
  );

  if (filtrados.length === 0) return <p>Nenhum item encontrado</p>;

  return (
    <ul>
      {filtrados.map(a => (
        <li key={a.id}>{a.titulo} - {a.artista} ({a.ano}) - Nota: {a.avaliacao}</li>
      ))}
    </ul>
  );
}