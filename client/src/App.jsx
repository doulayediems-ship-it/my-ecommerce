import { useState } from 'react';
import { ArrowRight, Search, ShoppingBag, Menu, X, Truck, ShieldCheck, Headphones, ChevronRight } from 'lucide-react';

const categories = [
  { name: 'Sport & mode', detail: 'Maillots, vêtements et accessoires', mark: '01', tone: 'sport' },
  { name: 'Maison & quotidien', detail: 'Les essentiels pour tous les jours', mark: '02', tone: 'home' },
  { name: 'Tech & accessoires', detail: 'Des objets pratiques et malins', mark: '03', tone: 'tech' }
];

const products = [
  { name: 'Sélection sport', category: 'Sport & mode', price: 'À découvrir', tag: 'Populaire', tone: 'product-sport', symbol: 'K' },
  { name: 'Essentiels maison', category: 'Maison & quotidien', price: 'À découvrir', tag: 'Pratique', tone: 'product-home', symbol: '⌂' },
  { name: 'Accessoires utiles', category: 'Tech & accessoires', price: 'À découvrir', tag: 'Nouveau', tone: 'product-tech', symbol: '✳' }
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState('Tout');
  const visibleProducts = products.filter(p =>
    (active === 'Tout' || p.category === active) &&
    (p.name.toLowerCase().includes(query.toLowerCase()) || p.category.toLowerCase().includes(query.toLowerCase()))
  );

  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <div className="site-shell">
      <div className="announcement">KAIROS STORE <span>— La sélection évolue, les bonnes trouvailles restent.</span></div>
      <header className="header">
        <a className="brand" href="#top" aria-label="Kairos Store accueil"><span className="brand-mark">K</span><span>KAIROS<span className="brand-light"> STORE</span></span></a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Ouvrir le menu">{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          <button onClick={() => goTo('top')}>Accueil</button>
          <button onClick={() => goTo('categories')}>Catégories</button>
          <button onClick={() => goTo('selection')}>Notre sélection</button>
          <button onClick={() => goTo('about')}>À propos</button>
          <button onClick={() => goTo('contact')}>Contact</button>
        </nav>
        <button className="bag-button" onClick={() => goTo('selection')} aria-label="Voir la sélection"><ShoppingBag size={18}/><span>Explorer</span></button>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow"><span></span> BIENVENUE CHEZ KAIROS</p>
            <h1>Les bonnes trouvailles.<br/><em>Au bon moment.</em></h1>
            <p className="hero-text">Une boutique en ligne pensée pour découvrir des produits utiles, tendance et accessibles. Une sélection qui grandira avec vos envies.</p>
            <div className="hero-actions">
              <button className="primary-button" onClick={() => goTo('selection')}>Découvrir la boutique <ArrowRight size={17}/></button>
              <button className="text-button" onClick={() => goTo('categories')}>Voir les catégories <ChevronRight size={16}/></button>
            </div>
            <div className="hero-note"><span className="note-line"></span> SIMPLE · UTILE · ACCESSIBLE</div>
          </div>
          <div className="hero-art" aria-label="Illustration graphique Kairos Store">
            <div className="art-orbit orbit-one"></div><div className="art-orbit orbit-two"></div>
            <div className="art-card"><span className="art-k">K</span><span className="art-card-label">KAIROS<br/>STORE</span></div>
            <span className="art-caption">TROUVEZ<br/>VOTRE PROCHAIN<br/><b>COUP DE CŒUR.</b></span>
            <span className="art-index">01 / 03</span>
          </div>
        </section>

        <section className="trust-strip">
          <div><Truck/><span><b>Livraison à organiser</b><small>Selon la destination</small></span></div>
          <div><ShieldCheck/><span><b>Informations claires</b><small>Des offres présentées honnêtement</small></span></div>
          <div><Headphones/><span><b>Contact direct</b><small>Une question ? Échangeons</small></span></div>
        </section>

        <section className="section categories-section" id="categories">
          <div className="section-heading"><div><p className="eyebrow">EXPLORER</p><h2>Nos univers</h2></div><p>Trois portes d’entrée pour commencer.<br/>La sélection sera enrichie progressivement.</p></div>
          <div className="category-grid">
            {categories.map((cat) => <button className={`category-card ${cat.tone}`} key={cat.name} onClick={() => { setActive(cat.name); goTo('selection'); }}>
              <span className="category-number">{cat.mark}</span><span className="category-symbol">{cat.tone === 'sport' ? '↗' : cat.tone === 'home' ? '⌂' : '✳'}</span>
              <span className="category-info"><b>{cat.name}</b><small>{cat.detail}</small></span><ArrowRight className="category-arrow"/>
            </button>)}
          </div>
        </section>

        <section className="section selection-section" id="selection">
          <div className="section-heading"><div><p className="eyebrow">À DÉCOUVRIR</p><h2>La sélection Kairos</h2></div><p>Les premières références seront ajoutées<br/>après validation des produits et des prix.</p></div>
          <div className="catalog-tools">
            <div className="filters">{['Tout', ...categories.map(c => c.name)].map(label => <button key={label} className={active === label ? 'filter active' : 'filter'} onClick={() => setActive(label)}>{label}</button>)}</div>
            <label className="search-box"><Search size={17}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Rechercher un univers"/></label>
          </div>
          <div className="product-grid">
            {visibleProducts.map(p => <article className="product-card" key={p.name}>
              <div className={`product-visual ${p.tone}`}><span className="product-tag">{p.tag}</span><span className="product-symbol">{p.symbol}</span><span className="visual-word">KAIROS<br/>SELECTION</span></div>
              <div className="product-meta"><div><small>{p.category}</small><h3>{p.name}</h3></div><span className="product-price">{p.price}</span></div>
              <p className="coming-soon">Produits en préparation</p>
            </article>)}
            {visibleProducts.length === 0 && <p className="empty-state">Aucun univers ne correspond à cette recherche.</p>}
          </div>
        </section>

        <section className="about-band" id="about"><div><p className="eyebrow">L'ESPRIT KAIROS</p><h2>Une boutique simple.<br/><em>Des choix réfléchis.</em></h2></div><p>Notre objectif : réunir progressivement des produits intéressants dans une expérience claire, pratique et agréable sur téléphone comme sur ordinateur.</p></section>
      </main>

      <footer id="contact" className="footer"><div className="footer-top"><a className="brand footer-brand" href="#top"><span className="brand-mark">K</span><span>KAIROS<span className="brand-light"> STORE</span></span></a><p>Les bonnes trouvailles, au bon moment.</p><button className="footer-contact" onClick={() => window.location.href = 'mailto:contact@kairos-store.example'}>Nous contacter <ArrowRight size={16}/></button></div><div className="footer-bottom"><span>© 2026 Kairos Store — Site en construction.</span><span>Sénégal · Afrique francophone</span></div></footer>
    </div>
  );
}