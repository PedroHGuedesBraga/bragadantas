 import './App.css';

import HeroCard from './components/Cards/HeroCard';

import DoutoraCard from './components/Cards/DoutoraCard';

import CidadeCard from './components/Cards/CidadeCard';


export default function App() {

const cidades = [

{ cidade: 'João Pessoa', telefone: '83998887271' },

{ cidade: 'Campina Grande', telefone: '83998887271' },

{ cidade: 'Sousa', telefone: '83998887271' },

{ cidade: 'Patos', telefone: '83998887271' },

{ cidade: 'Natal', telefone: '83998887271' },

];


return (

<div className="home">

<HeroCard />

<DoutoraCard />

<div className="cards-container">

{cidades.map(({ cidade, telefone }) => (

<CidadeCard key={cidade} cidade={cidade} telefone={telefone} />

))}

</div>

</div>

);

} 