import { useState, useEffect } from "react";
import EventoCard from "../components/EventoCard";
import { useLocalStorage } from "../hooks/useLocalStorage";

export default function Home() {
  const [busca, setBusca] = useState("");
  const [carregando, setCarregando] = useState(true);
  const [eventos, setEventos] = useLocalStorage("ifms-eventos-cache", []);

  useEffect(() => {
    fetch("/db.json")
      .then((res) => {
        if (!res.ok) throw new Error("Erro de banco");
        return res.json();
      })
      .then((data) => {
        setEventos(data.eventos);
        setCarregando(false);
      })
      .catch((err) => {
        console.error("Offline:", err.message);
        setCarregando(false);
      });
  }, []);

  const eventosFiltrados = eventos.filter((evento) =>
    evento.titulo.toLowerCase().includes(busca.toLowerCase()),
  );

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Agenda do Campus</h1>
        <p>Consulte os eventos disponíveis e reserve sua vaga.</p>

        <input
          type="text"
          className="input-busca"
          placeholder="Buscar por evento"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />
      </div>

      {carregando ? (
        <h2 style={{ textAlign: "center", marginTop: "50px" }}>
          Carregando agenda...
        </h2>
      ) : (
        <div className="eventos-grid">
          {eventosFiltrados.length > 0 ? (
            eventosFiltrados.map((evento) => (
              <EventoCard key={evento.id} evento={evento} />
            ))
          ) : (
            <div className="estado-vazio">
              <h3>Nenhum evento encontrado</h3>
              <p>Tente buscar por outro termo.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
