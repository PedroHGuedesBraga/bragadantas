 import './App.css';

import HeroCard from './components/Cards/HeroCard';

import DoutoraCard from './components/Cards/DoutoraCard';

import CidadeCard from './components/Cards/CidadeCard';


export default function App() {

const cidades = [

{ cidade: 'João Pessoa' },

{ cidade: 'Campina Grande' },

{ cidade: 'Sousa' },

{ cidade: 'Patos' },

{ cidade: 'Rio Grande do Norte' },

{cidade: 'Ceára'},

{cidade: 'Pernambuco'},

{cidade: 'Demais estados.'}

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