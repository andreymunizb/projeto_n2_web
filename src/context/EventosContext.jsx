import { createContext, useContext } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

const EventosContext = createContext();

export function EventosProvider({ children }) {
  const [inscricoes, setInscricoes] = useLocalStorage("ifms-inscricoes", []);

  const alternarInscricao = (evento) => {
    const isInside = inscricoes.some((item) => item.id === evento.id);
    if (isInside) {
      setInscricoes(inscricoes.filter((item) => item.id !== evento.id));
      alert("Inscrição cancelada com sucesso!");
    } else {
      setInscricoes([...inscricoes, evento]);
      alert("Sua vaga foi garantida!");
    }
  };

  const verificarInscricao = (id) => inscricoes.some((item) => item.id === id);

  return (
    <EventosContext.Provider
      value={{ inscricoes, alternarInscricao, verificarInscricao }}
    >
      {children}
    </EventosContext.Provider>
  );
}

export const useEventos = () => useContext(EventosContext);
