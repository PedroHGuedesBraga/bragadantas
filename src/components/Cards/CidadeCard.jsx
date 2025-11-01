import './CidadeCard.css';

export default function CidadeCard({ cidade, telefone }) {
  const linkWpp = `https://wa.me/${telefone}?text=${encodeURIComponent(`Olá, gostaria de atendimento em ${cidade}.`)}`;

  return (
    <div className="cidade-card">
      <h3>{cidade}</h3>
      <a href={linkWpp} target="_blank" rel="noopener noreferrer" className="btn">
        Contatar WhatsApp
      </a>
    </div>
  );
}
