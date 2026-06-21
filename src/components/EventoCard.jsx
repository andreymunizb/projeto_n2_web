import { useState } from "react";
import { useEventos } from "../context/EventosContext";

export default function EventoCard({ evento }) {
  const { alternarInscricao, verificarInscricao } = useEventos();
  const estaInscrito = verificarInscricao(evento.id);
  const [modalAberto, setModalAberto] = useState(false);

  return (
    <>
      <div className="card-evento">
        <div className="card-tags">
          <span className="tag-tipo">{evento.tipo}</span>
          {evento.certificado && (
            <span className="tag-destaque">🏆 Certificado</span>
          )}
        </div>

        <div className="card-info">
          <h3>{evento.titulo}</h3>
          <p className="card-detalhe">
            {evento.data} • {evento.local}
          </p>
          <button className="btn-detalhes" onClick={() => setModalAberto(true)}>
            Ver mais detalhes
          </button>
        </div>

        <button
          className={`btn-reservar ${estaInscrito ? "cancelar" : ""}`}
          onClick={() => alternarInscricao(evento)}
        >
          {estaInscrito ? "Cancelar Inscrição" : "Garantir vaga"}
        </button>
      </div>

      {modalAberto && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Detalhes do Evento</h2>
              <button
                className="btn-fechar"
                onClick={() => setModalAberto(false)}
              >
                X
              </button>
            </div>

            <div className="modal-body">
              {evento.imagem && (
                <img
                  src={evento.imagem}
                  alt={`Capa do evento ${evento.titulo}`}
                  className="modal-imagem"
                />
              )}

              <h3 className="modal-titulo">{evento.titulo}</h3>
              <p>
                <strong>Data:</strong> {evento.data}
              </p>
              <p>
                <strong>Local:</strong> {evento.local}
              </p>
              <p>
                <strong>Categoria:</strong> {evento.tipo}
              </p>
              <hr />
              <p className="modal-descricao">
                {evento.descricao ||
                  "Participe deste evento para expandir seus conhecimentos. Garanta sua vaga!"}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
