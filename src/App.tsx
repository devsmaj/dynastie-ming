import { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, BedDouble, ChevronDown, Clock3, Facebook, Languages, MapPin, Menu, Phone, Utensils, Wine, X } from 'lucide-react';

function WhatsAppIcon() {
  return <svg className="whatsapp-icon" viewBox="0 0 32 32" role="img" aria-label="WhatsApp" xmlns="http://www.w3.org/2000/svg">
    <path fill="currentColor" d="M16.04 3C9.02 3 3.3 8.7 3.3 15.7c0 2.24.6 4.43 1.73 6.35L3.2 28.8l6.93-1.8a12.8 12.8 0 0 0 5.9 1.43h.01c7.02 0 12.74-5.7 12.74-12.72A12.68 12.68 0 0 0 16.04 3Zm0 23.28h-.01c-1.8 0-3.56-.48-5.1-1.4l-.37-.22-4.11 1.07 1.1-4.01-.24-.4a10.55 10.55 0 0 1-1.62-5.62c0-5.82 4.74-10.55 10.57-10.55a10.5 10.5 0 0 1 7.48 3.1 10.48 10.48 0 0 1 3.08 7.48c0 5.82-4.74 10.55-10.56 10.55Zm5.8-7.9c-.32-.16-1.88-.93-2.17-1.03-.29-.1-.5-.16-.7.16-.2.3-.8 1.02-.98 1.23-.18.2-.36.23-.67.08-.31-.16-1.31-.48-2.5-1.53-.92-.82-1.54-1.83-1.72-2.14-.18-.31-.02-.48.14-.64.14-.14.31-.36.47-.54.15-.18.2-.31.31-.52.1-.2.05-.39-.03-.54-.08-.16-.7-1.69-.96-2.31-.25-.6-.51-.52-.7-.53h-.6c-.2 0-.54.08-.82.39-.28.3-1.07 1.05-1.07 2.57s1.1 2.98 1.25 3.19c.15.2 2.17 3.31 5.25 4.64.73.31 1.3.5 1.74.64.73.23 1.4.2 1.93.12.59-.09 1.88-.77 2.14-1.51.27-.75.27-1.39.19-1.52-.08-.13-.28-.2-.59-.36Z"/>
  </svg>;
}

const PHONE = '+23560955596';
const WHATSAPP = 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent('Bonjour Dynastie Ming, je souhaite avoir des informations sur votre établissement.');
const ADDRESS = 'Quartier Chagoua, derrière Ex Bar Concept, N’Djamena, Tchad';
const images = {
  hero: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2200&q=88',
  dining: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=85',
  food: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=85',
  bar: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1000&q=85',
  room: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=85'
};
const links = [['Accueil','#home'],['À propos','#about'],['Services','#services'],['Galerie','#gallery'],['Avis','#reviews'],['Contact','#contact']];

const confettiPieces = Array.from({ length: 46 }, (_, i) => ({
  left: (i * 37 + 11) % 100,
  delay: (i % 12) * 0.045,
  drift: ((i * 19) % 160) - 80,
  spin: (i * 73) % 360,
  color: ['#d6b36f', '#f4e7c3', '#b72e35', '#ffffff', '#4d8a68'][i % 5],
}));

export default function App() {
  const [open, setOpen] = useState(false);
  const [english, setEnglish] = useState(false);
  const [languageMenuOpen, setLanguageMenuOpen] = useState(false);
  const [celebrationKey, setCelebrationKey] = useState(0);
  const [showCelebration, setShowCelebration] = useState(false);
  const celebrate = () => {
    setCelebrationKey((value) => value + 1);
    setShowCelebration(true);
  };
  useEffect(() => {
    if (!showCelebration) return;
    const timer = window.setTimeout(() => setShowCelebration(false), 3200);
    return () => window.clearTimeout(timer);
  }, [celebrationKey, showCelebration]);
  const t = (fr: string, en: string) => english ? en : fr;
  const close = () => setOpen(false);
  return <div className="site">
    <div className="topline"><span><MapPin size={13}/> Quartier Chagoua, N’Djamena</span><span>RESTAURANT · BAR · HÉBERGEMENT</span></div>
    <header className="header">
      <a className="brand" href="#home" onClick={close}><span className="brand-emblem"><img className="brand-logo" src={`${import.meta.env.BASE_URL}dynastie-ming-logo.jpg`} alt="Dynastie Ming logo" /><span className="year-ribbon">2027</span></span><span><b>DYNASTIE MING</b><small>RESTAURANT · BAR · HÉBERGEMENT</small></span></a>
      <nav className={open ? 'nav nav-open' : 'nav'}>{links.map(([label,href])=><a href={href} key={href} onClick={close}>{label}</a>)}<a className="mobile-contact" href={WHATSAPP} target="_blank" rel="noreferrer">Nous contacter</a></nav>
      <div className="actions"><div className="language-picker"><button className="lang" type="button" aria-label="Choose language" aria-expanded={languageMenuOpen} onClick={()=>setLanguageMenuOpen(!languageMenuOpen)}><Languages size={17}/><ChevronDown size={13}/></button>{languageMenuOpen && <div className="language-menu"><button type="button" className={!english ? 'selected' : ''} onClick={()=>{setEnglish(false);setLanguageMenuOpen(false);}}>FR — Français</button><button type="button" className={english ? 'selected' : ''} onClick={()=>{setEnglish(true);setLanguageMenuOpen(false);}}>EN — English</button></div>}</div><a className="header-button" href={WHATSAPP} target="_blank" rel="noreferrer"><WhatsAppIcon/> {t('Nous contacter','Contact us')}</a><button className="menu-button" aria-label="Toggle navigation" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div>
    </header>
    <main>
      <section className="hero" id="home"><img src={images.hero} alt="Ambiance élégante de restaurant" /><div className="shade"/><div className="hero-copy"><span className="eyebrow">VOTRE ADRESSE À N’DJAMENA</span><button className="celebrate-button" onClick={celebrate} aria-label="Lancer les feux d’artifice du Nouvel An">✦ BONNE ANNÉE 2027 <span>CLIQUEZ POUR CÉLÉBRER</span></button><h1>{t('Un lieu.\nPlusieurs expériences.','One place.\nMany experiences.')}</h1><p>{t('Un espace dédié à la restauration, aux moments de détente et à l’hébergement.','A destination for dining, relaxing moments and accommodation.')}</p><div className="hero-actions"><a className="gold-button" href="#services">{t('Découvrir nos services','Explore our services')} <ArrowUpRight size={16}/></a><a className="outline-button" href={WHATSAPP} target="_blank" rel="noreferrer"><WhatsAppIcon/> WhatsApp</a></div></div><a className="scroll" href="#about"><ArrowDown size={15}/> DÉFILER</a><span className="hero-count">01 <i/> 03</span></section>
      <section className="intro wrap" id="about"><span className="eyebrow dark">01 / BIENVENUE</span><div className="intro-grid"><h2>{t('L’art de recevoir,\nà votre manière.','The art of hosting,\nyour way.')}</h2><div><p>{t('Dynastie Ming réunit restaurant, bar et hébergement dans un même établissement à N’Djamena. Que vous veniez pour partager un repas, prendre un verre ou vous renseigner sur nos chambres, notre équipe est à votre écoute.','Dynastie Ming brings together a restaurant, bar and accommodation in N’Djamena. Whether you are joining us for a meal, a drink or an accommodation enquiry, our team is here to help.')}</p><a className="text-link" href="#contact">{t('Nous trouver','Find us')} <ArrowRight size={16}/></a></div></div></section>
      <section className="services" id="services"><div className="wrap"><div className="section-head"><div><span className="eyebrow dark">02 / NOS ESPACES</span><h2>{t('À chacun son moment.','A place for every moment.')}</h2></div><p>{t('Trois façons de profiter de Dynastie Ming.','Three ways to experience Dynastie Ming.')}</p></div><div className="cards">
        <article className="card card-feature"><div className="photo"><img src={images.dining} alt="Salle de restaurant, image illustrative" loading="lazy"/><span>01</span></div><div className="card-copy"><Utensils/><div><h3>Restaurant</h3><p>{t('Un cadre pour vos repas et vos retrouvailles. Contactez-nous pour découvrir la carte.','A welcoming setting for meals and get-togethers. Contact us for the menu.')}</p><a href={WHATSAPP} target="_blank" rel="noreferrer">{t('Demander la carte','Ask for the menu')} <ArrowUpRight size={14}/></a></div></div></article>
        <article className="card"><div className="photo"><img src={images.bar} alt="Ambiance de bar, image illustrative" loading="lazy"/><span>02</span></div><div className="card-copy"><Wine/><div><h3>Bar & détente</h3><p>{t('Un espace pour se retrouver et profiter d’un moment de détente.','A space to meet, unwind and enjoy a relaxed moment.')}</p><a href={WHATSAPP} target="_blank" rel="noreferrer">{t('En savoir plus','Discover more')} <ArrowUpRight size={14}/></a></div></div></article>
        <article className="card"><div className="photo"><img src={images.room} alt="Chambre, image illustrative" loading="lazy"/><span>03</span></div><div className="card-copy"><BedDouble/><div><h3>Hébergement</h3><p>{t('Besoin d’une chambre ? Écrivez-nous pour connaître les options et les tarifs.','Looking for a room? Message us to ask about options and rates.')}</p><a href={WHATSAPP} target="_blank" rel="noreferrer">{t('Demander une chambre','Enquire about a room')} <ArrowUpRight size={14}/></a></div></div></article>
      </div></div></section>
      <section className="banner"><img src={images.food} alt="Table gastronomique, image illustrative" loading="lazy"/><div/><div className="banner-copy"><span className="eyebrow">DYNASTIE MING · N’DJAMENA</span><h2>{t('Votre prochain moment\ncommence ici.','Your next moment\nstarts here.')}</h2><a className="gold-button" href={WHATSAPP} target="_blank" rel="noreferrer">{t('Échanger avec nous','Talk to us')} <ArrowUpRight size={16}/></a></div></section>
      <section className="gallery wrap" id="gallery"><div className="section-head"><div><span className="eyebrow dark">03 / GALERIE</span><h2>{t('Un aperçu de l’expérience.','A glimpse of the experience.')}</h2></div><p>{t('Images d’ambiance temporaires à remplacer par les photos réelles.','Temporary illustrative images; replace with real venue photos.')}</p></div><div className="gallery-grid"><img src={images.dining} alt="Restaurant illustrative" loading="lazy"/><img src={images.food} alt="Cuisine illustrative" loading="lazy"/><img src={images.bar} alt="Bar illustrative" loading="lazy"/></div><small>Les photos présentées sont illustratives et ne représentent pas nécessairement l’établissement.</small></section>
      <section className="reviews" id="reviews"><div className="wrap"><span className="eyebrow">04 / AVIS CLIENTS</span><h2>{t('Votre expérience compte.','Your experience matters.')}</h2><p>{t('Nous serons heureux de partager ici les avis authentiques de nos clients.','We look forward to sharing genuine guest feedback here.')}</p><div className="review-box"><span>“</span><div><b>{t('Les avis de nos clients seront bientôt disponibles.','Guest reviews will be added here soon.')}</b><small>{t('Aucun témoignage vérifié fourni pour le moment.','No verified testimonials have been supplied yet.')}</small></div></div></div></section>
      <section className="contact wrap" id="contact"><div><span className="eyebrow dark">05 / CONTACT</span><h2>{t('Parlons de votre prochaine visite.','Let’s plan your next visit.')}</h2><p>{t('Une question sur le restaurant, le bar ou l’hébergement ? Contactez directement notre établissement.','Have a question about the restaurant, bar or accommodation? Get in touch with our team.')}</p><a className="dark-button" href={WHATSAPP} target="_blank" rel="noreferrer"><WhatsAppIcon/> {t('Écrire sur WhatsApp','Message on WhatsApp')}</a></div><div className="details"><div><MapPin/><section><small>ADRESSE</small><p>{ADDRESS}</p><a href="https://www.google.com/maps/search/?api=1&query=Dynastie+Ming%2C+Quartier+Chagoua%2C+N%27Djamena%2C+Tchad" target="_blank" rel="noreferrer">Google Maps <ArrowUpRight size={13}/></a></section></div><div><Phone/><section><small>TÉLÉPHONE</small><p>+235 60 95 55 96</p><a href={'tel:'+PHONE}>Appeler <ArrowUpRight size={13}/></a></section></div><div><Clock3/><section><small>HORAIRES</small><p>{t('Contactez-nous pour confirmer les horaires.','Contact us to confirm opening hours.')}</p></section></div></div></section>
    </main>
    <footer className="footer"><div className="footer-main"><a className="brand" href="#home"><span className="brand-emblem"><img className="brand-logo" src={`${import.meta.env.BASE_URL}dynastie-ming-logo.jpg`} alt="Dynastie Ming logo" /><span className="year-ribbon">2027</span></span><span><b>DYNASTIE MING</b><small>RESTAURANT · BAR · HÉBERGEMENT</small></span></a><p>{t('Restaurant, bar et hébergement à N’Djamena.','Restaurant, bar and accommodation in N’Djamena.')}</p><div className="social"><a href="https://www.facebook.com/112483418040022/" target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook/></a><a href={WHATSAPP} target="_blank" rel="noreferrer" aria-label="WhatsApp"><WhatsAppIcon/></a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Dynastie Ming. Tous droits réservés.</span><a className="developer-credit" href="https://devsmaj.github.io/devsmaj/" target="_blank" rel="noreferrer">Développé par <strong>Devsmaj</strong> <ArrowUpRight size={12}/></a><a href="#home">Retour en haut ↑</a></div></footer>
    {showCelebration && <div className="celebration-layer" key={celebrationKey} aria-hidden="true">
      <div className="celebration-message">✨ HAPPY NEW YEAR 2027 ✨</div>
      {confettiPieces.map((piece, index) => <i key={index} style={{ left: piece.left + '%', animationDelay: piece.delay + 's', backgroundColor: piece.color, transform: 'rotate(' + piece.spin + 'deg)', ['--drift' as string]: piece.drift + 'px' }} />)}
    </div>}
    <a className="float-wa" href={WHATSAPP} target="_blank" rel="noreferrer" aria-label="WhatsApp"><WhatsAppIcon/></a>
  </div>;
}