import './CidadeCard.css';

const telefone = "558398887271"
export default function CidadeCard({ cidade }) {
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
