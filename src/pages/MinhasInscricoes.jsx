import { useEventos } from "../context/EventosContext";
import EventoCard from "../components/EventoCard";

export default function MinhasInscricoes() {
  const { inscricoes } = useEventos();

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Minhas Inscrições</h1>
        <p>Acompanhe os eventos que você garantiu vaga.</p>
      </div>

      <div className="eventos-grid">
        {inscricoes.length === 0 ? (
          <div className="estado-vazio">
            <h3>Nenhuma inscrição encontrada : (</h3>
            <p>Volte para a Agenda e garanta sua vaga nos eventos.</p>
          </div>
        ) : (
          inscricoes.map((evento) => (
            <EventoCard key={evento.id} evento={evento} />
          ))
        )}
      </div>
    </div>
  );
}
