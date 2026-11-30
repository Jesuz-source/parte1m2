export default function Resumo({ resumo }) {
  if (!resumo) return null;
  return (
    <div className="resumo">
      <h3>Resumo da Coleção</h3>
      <p>Total: {resumo.total} | Média: {resumo.media_avaliacao} | Melhor: {resumo.melhor}</p>
    </div>
  );
}