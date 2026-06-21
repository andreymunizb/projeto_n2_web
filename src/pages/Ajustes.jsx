export default function Ajustes() {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Ajustes / Suporte</h1>
        <p>Preferências da conta e canais de atendimento.</p>
      </div>

      <div
        style={{
          padding: "20px",
          backgroundColor: "white",
          borderRadius: "8px",
          border: "1px solid #cbd5e1",
          marginBottom: "20px",
        }}
      >
        <h3>Notificações</h3>
        <p>
          <input type="checkbox" defaultChecked /> Receber alertas de eventos
          novos
        </p>
        <p>
          <input type="checkbox" defaultChecked /> Sincronizar dados
          automaticamente quando online
        </p>
      </div>

      <div
        style={{
          padding: "20px",
          backgroundColor: "white",
          borderRadius: "8px",
          border: "1px solid #cbd5e1",
        }}
      >
        <h3>Suporte</h3>
        <p>Está com problemas? Entre em contato com o suporte:</p>

        <div className="suporte-botoes">
          <a
            href="mailto:suporte@ifms.ficticio.edu.br?subject=Suporte%20App%20Agenda"
            className="btn-suporte email"
          >
            ✉️ Enviar E-mail
          </a>

          <a
            href="https://wa.me/5567999999999?text=Ol%C3%A1%2C%20estou%20com%20problemas%20no%20app%20Agenda%20de%20Eventos%20do%20IFMS."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-suporte whatsapp"
          >
            💬 Chamar no WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
