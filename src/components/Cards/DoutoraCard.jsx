import './DoutoraCard.css';

export default function DoutoraCard() {
  const linkWpp = "https://wa.me/558398887271?text=Ol%C3%A1,%20gostaria%20de%20falar%20com%20um%20advogado"
  const linkInsta = "https://www.instagram.com/braga_dantas_advocacia/"
  return (
    <div className="doutora-card">
      <h2>Doutora Inayarah Guedes</h2>
      <p>Mestre em Direito do Trabalho. Também atuamos Direito de Família, do consumidor e Civil. Auxilia você na busca dos seus direitos, saiba como:</p>
      <a href={linkWpp} target="_blank" rel="noopener noreferrer" className="btn">
        Contatar WhatsApp
      </a>
      <p></p>
      <a href={linkInsta} target="_blank" rel="noopener noreferrer" className="btn-insta">
        Contatar Instagram
      </a>
    </div>
  );
}
