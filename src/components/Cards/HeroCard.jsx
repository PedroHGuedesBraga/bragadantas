import './HeroCard.css';

export default function HeroCard() {
  return (
    <div className="hero-card">
      <img src="/LOGOBRAGA.png" alt="BragaDantas Logo" className="hero-logo" />
      <h1 className="hero-text">Bem-vindo</h1>
      <p className="hero-subtext">
        Braga Dantas advocacia é um escritório especializado no direito do Trabalho e Previdenciário. Atendemos em João Pessoa e Região, Campina Grande e Região, Sousa, Patos e Natal.
      </p>
    </div>
  );
}
