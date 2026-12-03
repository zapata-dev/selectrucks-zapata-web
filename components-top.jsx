// Selectrucks Zapata — section components (part 1: Nav, Promociones, Search)

const fmtMXN = (n) => '$' + n.toLocaleString('es-MX');
const fmtMXNnoDec = (n) => '$' + Math.round(n).toLocaleString('es-MX');

// ─── Animated counter that fires once on viewport entry ──────
function AnimatedCounter({ target, suffix = '', decimals = 0 }) {
  const [count, setCount] = React.useState(0);
  const ref = React.useRef(null);
  const done = React.useRef(false);
  React.useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || done.current) return;
      done.current = true;
      const duration = 1400;
      const fps = 60;
      const steps = (duration / 1000) * fps;
      const increment = target / steps;
      let current = 0;
      const timer = setInterval(() => {
        current = Math.min(current + increment, target);
        setCount(decimals ? parseFloat(current.toFixed(decimals)) : Math.floor(current));
        if (current >= target) clearInterval(timer);
      }, 1000 / fps);
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, decimals]);
  return <span ref={ref}>{count}{suffix}</span>;
}

// ─────────────────────────────────────────────────────────── icons
const Icon = {
  Check:  () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>,
  Arrow:  () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>,
  Chev:   () => <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="6 9 12 15 18 9"/></svg>,
  Heart:  (p) => <svg width="16" height="16" viewBox="0 0 24 24" fill={p.filled?"currentColor":"none"} stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
  Phone:  () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
  Mail:   () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16"/><polyline points="22,6 12,13 2,6"/></svg>,
  Pin:    () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>,
  Menu:   () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>,
  Close:  () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  Truck:  () => <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="1" y="6" width="13" height="10"/><path d="M14 9h4l3 3v4h-7z"/><circle cx="5.5" cy="18" r="2"/><circle cx="17.5" cy="18" r="2"/></svg>,
  Search: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  Shield: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  Wa:     () => <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.7-.8-1.9-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.5-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.4.1-.6.1-.1.3-.3.4-.5.1-.2.2-.3.3-.5 0-.2 0-.4-.1-.5-.1-.1-.7-1.7-.9-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4 0 1.4 1 2.8 1.2 3 .1.2 2 3 4.8 4.2.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 1.9-1.3.2-.7.2-1.2.2-1.3 0-.2-.2-.3-.5-.4zM12 2a10 10 0 0 0-8.6 15l-1.4 5 5.1-1.4A10 10 0 1 0 12 2z"/></svg>,
  Instagram: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="3"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>,
  Fb: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12a10 10 0 1 0-11.6 9.87v-6.99H7.9V12h2.5V9.8c0-2.47 1.47-3.83 3.72-3.83 1.08 0 2.21.19 2.21.19v2.43h-1.24c-1.23 0-1.61.76-1.61 1.54V12h2.73l-.44 2.89h-2.29v6.99A10 10 0 0 0 22 12z"/></svg>,
  Yt: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.5 12 4.5 12 4.5s-7 0-8.9.6A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.6 8.9.6 8.9.6s7 0 8.9-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 23.5 12 31 31 0 0 0 23 7.2zM9.75 15.58v-7.16L15.82 12z"/></svg>,
  Gear: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>,
};

// ─────────────────────────────────────────────────────────── Navbar
function Navbar({ onContact, onBranch }) {
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <>
      <header className="nav" style={{ background: scrolled ? 'rgba(10,10,10,0.95)' : 'rgba(17,17,17,0.92)' }}>
        <div className="wrap nav__inner">
          <a href="#" className="nav__logo" aria-label="Selectrucks Zapata">
            <img src="assets/logo-selectrucks.png" alt="SelecTrucks | Zapata" />
          </a>
          <nav className="nav__links hide-mobile">
            <a href="index.html">Inicio</a>
            <a href="Selectrucks%20Zapata%20-%20Inventario.html">Inventario</a>
            <a href="Selectrucks%20Zapata%20-%20Financiamiento.html">Financiamiento</a>
            <a href="Selectrucks%20Zapata%20-%20Nosotros.html">Nosotros</a>
            <a href="Selectrucks%20Zapata%20-%20Contacto.html">Contacto</a>
          </nav>
          <div className="nav__cta">
            <a
              className="nav__tel hide-mobile"
              href="https://wa.me/525598160234?text=Hola%2C%20quiero%20informaci%C3%B3n%20de%20unidades%20disponibles."
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contactar por WhatsApp"
            >
              <Icon.Wa />
              <strong>Asesor por WhatsApp 24/7</strong>
            </a>
            <a className="btn btn--red" href="Selectrucks%20Zapata%20-%20Inventario.html">
              Ver unidades
            </a>
            <button className="nav__burger show-mobile" onClick={() => setOpen(!open)} aria-label="Menú">
              {open ? <Icon.Close /> : <Icon.Menu />}
            </button>
          </div>
        </div>
      </header>
      <div className={`mobile-menu ${open ? 'is-open' : ''}`}>
        <a href="index.html" onClick={() => setOpen(false)}>Inicio</a>
        <a href="Selectrucks%20Zapata%20-%20Inventario.html" onClick={() => setOpen(false)}>Inventario</a>
        <a href="Selectrucks%20Zapata%20-%20Financiamiento.html" onClick={() => setOpen(false)}>Financiamiento</a>
        <a href="Selectrucks%20Zapata%20-%20Nosotros.html" onClick={() => setOpen(false)}>Nosotros</a>
        <a href="Selectrucks%20Zapata%20-%20Contacto.html" onClick={() => setOpen(false)}>Contacto</a>
      </div>
    </>
  );
}

// ─────────────────────────────────────────────────────────── Promociones
// Carrusel de promociones y eventos. Para publicar un anuncio, edita PROMOS.
// type: 'promo' (rojo) · 'evento' (lima) · 'anuncio' (blanco) · 'navidad' (escena animada) · tab: nombre de su pestaña
// delay: cuánto dura en pantalla un anuncio de un solo arte (milisegundos)
// Un anuncio con `gallery` muestra sus artes completos (con miniaturas si son varios) y se pueden ampliar.
// branch: la sucursal como la dice el arte · form: su nombre en el formulario de Contacto, solo si es distinto.
// Las de Zapopan van a «Guadalajara Otero», para que el prospecto le llegue a un vendedor de Zapopan
// («Guadalajara» es otra sucursal, la de R. Michel).
const PROMO_ESPECIAL = [
  { name: 'Cascadia 2017',         branch: 'Guadalajara Zapopan', form: 'Guadalajara Otero', file: '01-cascadia-2017-zapopan.webp' },
  { name: 'Cascadia 2017',         branch: 'Tlalnepantla',                                   file: '02-cascadia-2017-tlalnepantla.webp' },
  { name: 'Cascadia 2012',         branch: 'Guadalajara Zapopan', form: 'Guadalajara Otero', file: '03-cascadia-2012-zapopan.webp' },
  { name: 'Cascadia 2021',         branch: 'Guadalajara Zapopan', form: 'Guadalajara Otero', file: '04-cascadia-2021-zapopan.webp' },
  { name: 'LT Hi Rise Euro 2022',  branch: 'Guadalajara Zapopan', form: 'Guadalajara Otero', file: '05-lt-hi-rise-euro-2022-zapopan.webp' },
  { name: 'VNL64T 2019',           branch: 'Guadalajara Zapopan', form: 'Guadalajara Otero', file: '06-vnl64t-2019-zapopan.webp' },
  { name: 'Cascadia 2018',         branch: 'Guadalajara Zapopan', form: 'Guadalajara Otero', file: '07-cascadia-2018-zapopan.webp' },
  { name: 'Cascadia 2020',         branch: 'Querétaro',                                      file: '08-cascadia-2020-queretaro.webp' },
  { name: 'Cascadia 2016',         branch: 'Tlalnepantla',                                   file: '10-cascadia-2016-tlalnepantla.webp' },
].map((a) => ({ ...a, image: 'assets/promo-especial/' + a.file }));

const PROMOS = [
  {
    type: 'promo',
    tab: 'Promoción especial',
    tabShort: 'Promo',
    tabSub: 'Precio especial',
    label: 'Promoción especial',
    gallery: PROMO_ESPECIAL,
    // Unidades disponibles: algunos modelos tienen más de una, así que no es el número de artes
    count: 7,
    countLabel: 'unidades en precio especial',
    // Cartel del remate: al aparecer, el número baja de «from» a «to»
    remate: { from: 16, to: 7, kicker: '¡Se están yendo!' },
    text: 'Hasta agotar existencias',
    cta: 'Me interesa esta unidad',
    // Contacto con la sucursal, el motivo y un mensaje de la unidad del arte actual
    hrefFor: (a) => 'Selectrucks%20Zapata%20-%20Contacto.html?' + new URLSearchParams({
      sucursal: a.form || a.branch,
      motivo: 'Promoción especial',
      mensaje: `Hola, quiero conocer más sobre la unidad ${a.name} de Zapata ${a.branch} que está en promoción especial.`,
    }).toString() + '#formulario',
  },
  {
    // Banner navideño: escena animada (un tracto jala el trineo de Santa) y cuenta regresiva a Navidad
    type: 'navidad',
    tab: 'Navidad',
    tabSub: () => {
      const c = cuentaNavidad(new Date());
      return c.hoy ? '¡Hoy es Navidad!' : `Faltan ${c.d} ${c.d === 1 ? 'día' : 'días'}`;
    },
    badge: () => { const c = cuentaNavidad(new Date()); return c.hoy ? null : c.d; },
    label: 'Diciembre en SelecTrucks Zapata',
    title: '¡Ya es mes navideño!',
    text: 'Este año Santa cambió los renos por un tracto.',
    delay: 12000,
    cta: 'Ver unidades disponibles',
    href: 'Selectrucks%20Zapata%20-%20Inventario.html',
  },
];
const PROMO_DELAY = 6000;
const PROMO_ART_DELAY = 2000;
const pad2 = (n) => String(n).padStart(2, '0');

// ─── Cartel del remate: «16» tachado que cae a un «7» gigante ──────────────
const REMATE_BURST = Array.from({ length: 36 }, (_, i) => {
  const a = (Math.PI * 2 * i) / 36;
  const r = i % 2 ? 41 : 50;
  return `${(50 + r * Math.cos(a)).toFixed(1)},${(50 + r * Math.sin(a)).toFixed(1)}`;
}).join(' ');

function RemateCartel({ r, active, reduced }) {
  const [n, setN] = React.useState(r.to);
  const [landed, setLanded] = React.useState(true);
  React.useEffect(() => {
    if (!active || reduced) { setN(r.to); setLanded(true); return undefined; }
    // Arranca en «from» y baja de uno en uno hasta «to»
    let v = r.from;
    setN(v); setLanded(false);
    let t = setTimeout(function tick() {
      v -= 1; setN(v);
      if (v > r.to) t = setTimeout(tick, 95);
      else setLanded(true);
    }, 650);
    return () => clearTimeout(t);
  }, [active]);
  return (
    <div className={`remate ${landed ? 'is-landed' : ''}`}>
      <p className="remate__kicker">{r.kicker}</p>
      <div className="remate__row" aria-hidden="true">
        <span className="remate__from">{r.from}</span>
        <svg className="remate__arrow" viewBox="0 0 64 44" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 8 Q22 44 54 26" /><path d="M40 20 L55 25 L48 39" />
        </svg>
        <span className="remate__to">
          <svg className="remate__burst" viewBox="0 0 100 100"><polygon points={REMATE_BURST} /></svg>
          <b>{n}</b>
          <small>unidades</small>
        </span>
      </div>
      <p className="remate__caption">
        Pasamos de {r.from} unidades disponibles a <strong>solo {r.to}</strong> en precio especial.
      </p>
    </div>
  );
}

// ─── Navidad: cuenta regresiva, tracto con el trineo de Santa y escena ──────
// Cuenta hasta el 25 de diciembre a las 0:00 (hora del navegador). El 25 dice «¡Feliz Navidad!».
function cuentaNavidad(now) {
  if (now.getMonth() === 11 && now.getDate() === 25) return { hoy: true, d: 0, h: 0, m: 0, s: 0 };
  let meta = new Date(now.getFullYear(), 11, 25);
  if (now >= meta) meta = new Date(now.getFullYear() + 1, 11, 25);
  let t = Math.max(0, Math.floor((meta - now) / 1000));
  const d = Math.floor(t / 86400); t -= d * 86400;
  const h = Math.floor(t / 3600); t -= h * 3600;
  const m = Math.floor(t / 60);
  return { hoy: false, d, h, m, s: t - m * 60 };
}

const Copo = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M12 2l-2.5 2.5M12 2l2.5 2.5M12 22l-2.5-2.5M12 22l2.5-2.5" />
  </svg>
);

function CuentaRegresiva() {
  const [c, setC] = React.useState(() => cuentaNavidad(new Date()));
  React.useEffect(() => {
    const t = setInterval(() => setC(cuentaNavidad(new Date())), 1000);
    return () => clearInterval(t);
  }, []);
  if (c.hoy) return <p className="navidad__hoy">¡Feliz Navidad!</p>;
  const cajas = [[c.d, c.d === 1 ? 'día' : 'días'], [c.h, 'horas'], [c.m, 'min'], [c.s, 'seg']];
  return (
    <div className="navidad__cuenta" role="timer" aria-label={`Faltan ${c.d} días para Navidad`}>
      <p className="navidad__cuenta-title">Cuenta regresiva para Navidad</p>
      <div className="navidad__regalos" aria-hidden="true">
        {cajas.map(([v, l], i) => (
          <div key={l} className={`navidad__regalo navidad__regalo--${i}`}>
            <svg className="navidad__lazo" viewBox="0 0 48 22">
              <path d="M24 14 C14 2 4 4 6 12 C8 18 18 17 24 14 Z" />
              <path d="M24 14 C34 2 44 4 42 12 C40 18 30 17 24 14 Z" />
              <circle cx="24" cy="14" r="4" />
            </svg>
            <strong>{pad2(v)}</strong>
            <span>{l}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Dibujo: un tracto (a la derecha) jala el trineo de Santa (a la izquierda); avanzan hacia la derecha
function TractoSanta() {
  const rueda = (cx) => (
    <g className="ts-rueda" key={cx}>
      <circle cx={cx} cy="164" r="18" fill="#141414" />
      <circle cx={cx} cy="164" r="9" fill="#a3acb5" />
      <path d={`M${cx - 9} 164 H${cx + 9} M${cx} 155 V173`} stroke="#5b636b" strokeWidth="2.5" />
    </g>
  );
  const focos = ['#ff3b3b', '#ffd54a', '#36d27a', '#4aa8ff', '#ff3b3b', '#ffd54a', '#36d27a'];
  return (
    <svg className="ts" viewBox="0 0 660 200" overflow="visible">
      <defs>
        <linearGradient id="ts-luz" x1="0" x2="1">
          <stop offset="0" stopColor="#fff6b0" stopOpacity="0.75" />
          <stop offset="1" stopColor="#fff6b0" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Trineo de Santa */}
      <g className="ts-trineo">
        <g className="ts-chispas" fill="#ffd54a">
          <circle cx="12" cy="120" r="3" /><circle cx="-6" cy="138" r="2.4" /><circle cx="4" cy="100" r="2" /><circle cx="-18" cy="112" r="1.8" />
        </g>
        <path d="M46 106 C30 98 30 66 52 60 C62 54 76 58 78 70 C88 84 84 102 72 108 Z" fill="#8a5a2b" />
        <rect x="44" y="44" width="20" height="20" rx="2" fill="#1f9d55" />
        <rect x="52" y="44" width="4" height="20" fill="#ffd54a" />
        <rect x="64" y="50" width="16" height="16" rx="2" fill="#2f7de1" transform="rotate(12 72 58)" />
        <rect x="70" y="50" width="4" height="16" fill="#fff" transform="rotate(12 72 58)" />
        {/* Santa */}
        <ellipse cx="140" cy="98" rx="30" ry="26" fill="#d4142a" />
        <rect x="111" y="94" width="58" height="8" fill="#1a1a1a" />
        <rect x="134" y="93" width="11" height="10" fill="none" stroke="#ffd54a" strokeWidth="2.2" />
        <path d="M160 88 Q180 84 192 92" stroke="#d4142a" strokeWidth="12" strokeLinecap="round" fill="none" />
        <circle cx="194" cy="93" r="7" fill="#1a1a1a" />
        <circle cx="146" cy="58" r="15" fill="#f6c9a4" />
        <path d="M130 60 Q132 86 146 88 Q162 86 162 60 Q154 68 146 66 Q138 68 130 60 Z" fill="#fff" />
        <circle cx="153" cy="60" r="3.6" fill="#e88b7a" />
        <circle cx="151" cy="53" r="1.9" fill="#222" />
        <path d="M132 48 Q135 30 151 29 Q166 29 163 47 Z" fill="#d4142a" />
        <path d="M140 33 Q124 24 113 37" stroke="#d4142a" strokeWidth="9" strokeLinecap="round" fill="none" />
        <circle cx="111" cy="39" r="6.5" fill="#fff" />
        <rect x="128" y="44" width="39" height="9" rx="4.5" fill="#fff" />
        {/* Caja del trineo */}
        <path d="M36 150 L30 98 Q30 88 40 90 L72 100 L204 104 Q224 104 232 88 Q238 76 246 82 Q252 88 244 104 L234 150 Z" fill="#c8102e" stroke="#ffd54a" strokeWidth="4" strokeLinejoin="round" />
        <path d="M62 132 q20 -14 40 0 t40 0 t40 0" stroke="#ffd54a" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M70 150 V174 M206 150 V174" stroke="#ffd54a" strokeWidth="5" />
        <path d="M22 160 q0 14 16 14 H234 q24 0 26 -22 q2 -12 -10 -12" fill="none" stroke="#ffd54a" strokeWidth="6" strokeLinecap="round" />
      </g>
      {/* Riendas de Santa y cadena al tracto */}
      <path d="M198 92 Q360 52 512 96" stroke="#ffd54a" strokeWidth="2.5" fill="none" />
      <path d="M244 140 L300 148" stroke="#cfd6dd" strokeWidth="4" strokeDasharray="7 4" />
      {/* Tracto */}
      <g className="ts-tracto">
        <path d="M640 120 L740 96 L740 172 Z" fill="url(#ts-luz)" />
        <g className="ts-humo" fill="#e9eef3">
          <circle cx="470" cy="26" r="7" /><circle cx="462" cy="14" r="9" /><circle cx="452" cy="0" r="11" />
        </g>
        <rect x="466" y="32" width="7" height="74" rx="3" fill="#c9d1d9" />
        <rect x="292" y="146" width="344" height="12" rx="3" fill="#2a2a2a" />
        <rect x="296" y="137" width="92" height="10" rx="2" fill="#3a3a3a" />
        <path d="M398 150 V78 Q398 60 416 60 H488 V150 Z" fill="#ce0000" />
        <path d="M416 60 Q440 44 488 44 V60 Z" fill="#a80000" />
        <text x="405" y="113" fontFamily="'League Spartan', sans-serif" fontWeight="800" fontSize="12.5" fill="#fff" letterSpacing="0.5">ZAPATA ///</text>
        <path d="M488 150 V44 Q522 44 536 70 L550 104 V150 Z" fill="#e01010" />
        <path d="M502 56 Q522 56 532 74 L542 100 H502 Z" fill="#9fd3ff" stroke="#1a1a1a" strokeWidth="3" strokeLinejoin="round" />
        <path d="M510 64 L520 64 L512 90" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="3" fill="none" />
        <path d="M494 112 H546" stroke="#a80000" strokeWidth="2" />
        <path d="M548 104 Q602 100 628 112 Q638 118 638 130 V150 H548 Z" fill="#ce0000" />
        <rect x="630" y="116" width="10" height="32" rx="2" fill="#d9dee3" />
        <ellipse cx="628" cy="124" rx="6" ry="4" fill="#fff6b0" />
        <rect x="620" y="148" width="26" height="9" rx="3" fill="#d9dee3" />
        <rect x="490" y="132" width="44" height="16" rx="8" fill="#d9dee3" />
        <circle cx="592" cy="126" r="9" fill="none" stroke="#1f9d55" strokeWidth="5" />
        <path d="M586 134 L592 128 L598 134 Z" fill="#d4142a" />
        {focos.map((c, i) => (
          <circle key={i} className="ts-foco" cx={406 + i * 12} cy="62" r="3.6" fill={c} style={{ animationDelay: `${(i % 3) * 0.25}s` }} />
        ))}
        {/* Gorro de Santa en el techo de la cabina */}
        <path d="M492 44 Q500 20 522 22 Q534 26 532 44 Z" fill="#d4142a" />
        <path d="M502 26 Q490 16 480 26" stroke="#d4142a" strokeWidth="8" strokeLinecap="round" fill="none" />
        <circle cx="478" cy="28" r="6" fill="#fff" />
        <rect x="488" y="40" width="48" height="8" rx="4" fill="#fff" />
        {[330, 374, 596].map(rueda)}
      </g>
    </svg>
  );
}

function NavidadSlide({ p, on }) {
  // Copos con posiciones fijas (se ven aleatorios, pero no cambian al volver a dibujar)
  const copos = React.useMemo(() => Array.from({ length: 42 }, (_, i) => ({
    left: (i * 37 + 11) % 100,
    size: 3 + ((i * 7) % 5),
    dur: 7 + ((i * 13) % 7),
    delay: -((i * 29) % 13),
  })), []);
  return (
    <div className="navidad">
      <div className="navidad__marco">
        <div className="navidad__foquitos" aria-hidden="true">
          {Array.from({ length: 22 }, (_, i) => <i key={i} style={{ animationDelay: `${(i % 4) * 0.35}s` }} />)}
        </div>
        <div className="navidad__nieve" aria-hidden="true">
          {copos.map((c, i) => (
            <span key={i} style={{ left: c.left + '%', width: c.size, height: c.size, animationDuration: c.dur + 's', animationDelay: c.delay + 's' }} />
          ))}
        </div>
        <div className="navidad__contenido">
          <div className="navidad__texto">
            <span className="navidad__tag"><Copo /> {p.label}</span>
            <h3 className="navidad__titulo">{p.title.replace(' navideño!', '')} <em>navideño!</em></h3>
            <p className="navidad__sub">{p.text}</p>
            <a className="btn navidad__cta" href={p.href} tabIndex={on ? 0 : -1}>{p.cta} <Icon.Arrow /></a>
          </div>
          <CuentaRegresiva />
        </div>
        <div className="navidad__escena" aria-hidden="true">
          <div className="navidad__luna" />
          <div className="navidad__pinos navidad__pinos--lejos" />
          <div className="navidad__pinos" />
          <div className="navidad__camino" />
          {on && <div className="navidad__convoy"><TractoSanta /></div>}
        </div>
      </div>
    </div>
  );
}

function PromoGallery({ items, current, active, onSelect, onZoom }) {
  const thumbsRef = React.useRef(null);
  React.useEffect(() => {
    const box = thumbsRef.current;
    const el = box && box.children[current];
    if (!el || box.scrollWidth <= box.clientWidth) return;
    box.scrollTo({ left: el.offsetLeft - box.clientWidth / 2 + el.offsetWidth / 2, behavior: 'smooth' });
  }, [current]);

  return (
    <div className={`promo-gallery ${items.length === 1 ? 'promo-gallery--single' : ''}`}>
      <img className="promo-gallery__bg" src={items[current].image} alt="" aria-hidden="true" />
      <div className="promo-gallery__track" style={{ '--i': current }}>
        {items.map((a, i) => (
          <img
            key={a.file}
            className={`promo-gallery__item ${i === current ? 'is-current' : ''}`}
            src={a.image}
            alt={i === current ? (a.alt || `${a.name}, Zapata ${a.branch}. Precio especial.`) : ''}
            aria-hidden={i !== current}
            loading={active && Math.abs(i - current) <= 1 ? 'eager' : 'lazy'}
            onClick={i === current ? onZoom : () => onSelect(i)}
          />
        ))}
      </div>
      <button className="promo-gallery__zoom" onClick={onZoom} tabIndex={active ? 0 : -1} aria-label="Ver arte en grande">
        <Icon.Search /> <span>Ampliar</span>
      </button>
      {items.length > 1 && <div className="promo-gallery__thumbs" ref={thumbsRef}>
        {items.map((a, i) => (
          <button
            key={a.file}
            className={`promo-gallery__thumb ${i === current ? 'is-current' : ''}`}
            onClick={() => onSelect(i)}
            aria-label={`${a.name}, Zapata ${a.branch}`}
            aria-current={i === current}
            tabIndex={active ? 0 : -1}
          >
            <img src={a.image} alt="" loading="lazy" />
          </button>
        ))}
      </div>}
    </div>
  );
}

function PromoLightbox({ items, current, onClose, onStep }) {
  const closeRef = React.useRef(null);
  React.useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (closeRef.current) closeRef.current.focus();
    return () => { document.body.style.overflow = prev; };
  }, []);
  React.useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onStep(1);
      if (e.key === 'ArrowLeft') onStep(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, onStep]);

  const a = items[current];
  const stop = (fn) => (e) => { e.stopPropagation(); fn(); };
  return (
    <div className="promo-lightbox" role="dialog" aria-modal="true" aria-label="Arte en grande" onClick={onClose}>
      <figure className="promo-lightbox__inner" onClick={(e) => e.stopPropagation()}>
        <img src={a.image} alt={a.alt || `${a.name}, Zapata ${a.branch}. Precio especial.`} />
        <figcaption className="promo-lightbox__bar mono">
          <span><strong>{a.name}</strong> · Zapata {a.branch}</span>
          {items.length > 1 && <span>{pad2(current + 1)} / {pad2(items.length)}</span>}
        </figcaption>
      </figure>
      <button className="promo-lightbox__close" ref={closeRef} onClick={stop(onClose)} aria-label="Cerrar"><Icon.Close /></button>
      {items.length > 1 && (
        <>
          <button className="promo-lightbox__arrow promo-lightbox__arrow--prev" onClick={stop(() => onStep(-1))} aria-label="Arte anterior">
            <span className="promo-car__arrow-icon--prev"><Icon.Arrow /></span>
          </button>
          <button className="promo-lightbox__arrow promo-lightbox__arrow--next" onClick={stop(() => onStep(1))} aria-label="Arte siguiente">
            <Icon.Arrow />
          </button>
        </>
      )}
    </div>
  );
}

function PromoBanner() {
  const [index, setIndex] = React.useState(0);
  const [art, setArt] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  const [run, setRun] = React.useState(0);
  const [zoom, setZoom] = React.useState(false);
  const touchX = React.useRef(null);
  const total = PROMOS.length;
  const arts = PROMOS[index].gallery ? PROMOS[index].gallery.length : 0;
  const reduced = React.useMemo(
    () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches, []);

  const goSlide = (i, fromEnd = false) => {
    const n = (i + total) % total;
    const g = PROMOS[n].gallery;
    setIndex(n);
    setArt(fromEnd && g ? g.length - 1 : 0);
    setRun((r) => r + 1);
  };
  const pickArt = (i) => { setArt(i); setRun((r) => r + 1); };
  // Dentro de una galería las flechas avanzan arte por arte; al terminar pasan a la siguiente pestaña
  const step = (dir) => {
    if (arts && art + dir >= 0 && art + dir < arts) { pickArt(art + dir); return; }
    goSlide(index + dir, dir < 0);
  };

  React.useEffect(() => {
    if (paused || reduced || zoom) return;
    const t = setTimeout(() => step(1), arts > 1 ? PROMO_ART_DELAY : (PROMOS[index].delay || PROMO_DELAY));
    return () => clearTimeout(t);
  }, [index, art, paused, run, reduced, zoom]);

  const resume = () => { setPaused(false); setRun((r) => r + 1); };
  const onTouchStart = (e) => { touchX.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    if (touchX.current == null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
    touchX.current = null;
  };
  const onKeyDown = (e) => {
    if (zoom || e.target.getAttribute('role') === 'tab') return;
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  };
  const onTabKey = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const n = (index + (e.key === 'ArrowRight' ? 1 : -1) + total) % total;
      goSlide(n);
      const tabs = e.currentTarget.parentNode.children;
      tabs[n] && tabs[n].focus();
    }
  };

  const current = PROMOS[index];
  return (
    <section className="promo" id="promociones" aria-label="Promociones y eventos">
      <div
        className={`wrap promo__box ${paused || reduced ? 'is-paused' : ''}`}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={resume}
        onFocus={() => setPaused(true)}
        onBlur={resume}
        onKeyDown={onKeyDown}
      >

        <div className={`promo-stage promo-stage--${current.type}`}>
          <div className="promo-car" aria-roledescription="carrusel" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
            <div className="promo-car__track">
              {PROMOS.map((p, i) => {
                const on = i === index;
                const pos = on ? art : 0;
                const cur = p.gallery ? p.gallery[pos] : null;
                return (
                  <article
                    key={p.tab}
                    id={`promo-slide-${i}`}
                    role="tabpanel"
                    aria-labelledby={`promo-tab-${i}`}
                    className={`promo-slide promo-slide--${p.type} ${p.gallery ? 'promo-slide--gallery' : ''} ${on ? 'is-active' : ''}`}
                    aria-hidden={!on}
                  >
                    {p.type === 'navidad' ? <NavidadSlide p={p} on={on} /> : (<>
                    <div className="promo-slide__media">
                      {p.gallery
                        ? <PromoGallery items={p.gallery} current={pos} active={on} onSelect={pickArt} onZoom={() => setZoom(true)} />
                        : <img src={p.image} alt={p.alt} loading="lazy" style={p.focus ? { objectPosition: p.focus } : undefined} />}
                    </div>
                    <div className="promo-slide__panel">
                      <div className="promo-slide__body">
                        <span className={`promo-slide__tag ${p.remate ? 'promo-slide__tag--remate' : ''}`}>{p.label}</span>
                        {p.countLabel ? (
                          <>
                            {p.remate ? <RemateCartel r={p.remate} active={on} reduced={reduced} /> : (<>
                              <h3 className="promo-slide__headline">
                                <strong>{p.count || p.gallery.length}</strong> {p.countLabel}
                              </h3>
                              <p className="promo-slide__desc">{p.desc}</p>
                            </>)}
                            <p className="promo-slide__stock"><span className="promo-slide__pulse" aria-hidden="true" />{p.text}</p>
                          </>
                        ) : (
                          <>
                            <h3 className="promo-slide__headline">{p.title}</h3>
                            <p className="promo-slide__desc">{p.text}</p>
                            {p.perks && (
                              <ul className="promo-slide__perks">
                                {p.perks.map((k) => <li key={k}>{k}</li>)}
                              </ul>
                            )}
                            {p.legal && <p className="promo-slide__legal">{p.legal}</p>}
                          </>
                        )}
                      </div>
                      <div className="promo-slide__foot">
                        {p.countLabel && cur ? (
                          <div className="promo-slide__unit" aria-live={on ? 'polite' : undefined}>
                            <span className="promo-slide__unit-label">Modelo {pad2(pos + 1)} de {pad2(p.gallery.length)}</span>
                            <strong>{cur.name}</strong>
                            <span className="promo-slide__unit-branch"><Icon.Pin /> Zapata {cur.branch}</span>
                          </div>
                        ) : (
                          <span className="promo-slide__place"><Icon.Pin /> {p.meta}</span>
                        )}
                        <a className="btn promo-slide__cta" href={p.hrefFor && cur ? p.hrefFor(cur) : p.href} tabIndex={on ? 0 : -1}>
                          {p.cta} <Icon.Arrow />
                        </a>
                      </div>
                    </div>
                    </>)}
                  </article>
                );
              })}
            </div>

            <div className="promo-car__nav">
              <button className="promo-car__arrow" onClick={() => step(-1)} aria-label="Anterior">
                <span className="promo-car__arrow-icon promo-car__arrow-icon--prev"><Icon.Arrow /></span>
              </button>
              <button className="promo-car__arrow" onClick={() => step(1)} aria-label="Siguiente">
                <Icon.Arrow />
              </button>
            </div>
          </div>

          <div className="promo-tabs" role="tablist" aria-label="Secciones de promociones">
            {PROMOS.map((p, i) => {
              const on = i === index;
              const n = p.gallery ? p.gallery.length : 1;
              const sub = typeof p.tabSub === 'function' ? p.tabSub() : p.tabSub;
              const badge = p.badge ? p.badge() : (p.countLabel ? (p.count || p.gallery.length) : null);
              return (
                <button
                  key={p.tab}
                  role="tab"
                  id={`promo-tab-${i}`}
                  aria-selected={on}
                  aria-controls={`promo-slide-${i}`}
                  tabIndex={on ? 0 : -1}
                  className={`promo-tab promo-tab--${p.type} ${on ? 'is-active' : ''}`}
                  onClick={() => goSlide(i)}
                  onKeyDown={onTabKey}
                >
                  <span className="promo-tab__mark" aria-hidden="true" />
                  <span className="promo-tab__text">
                    <span className="promo-tab__label">
                      {p.tabShort ? <><span className="promo-tab__largo">{p.tab}</span><span className="promo-tab__corto">{p.tabShort}</span></> : p.tab}
                    </span>
                    <span className="promo-tab__sub">{sub}</span>
                  </span>
                  {badge != null && <span className="promo-tab__badge" aria-label={p.countLabel ? `${badge} unidades` : `${badge} días`}>{badge}</span>}
                  <span className="promo-tab__go" aria-hidden="true">{p.type === 'navidad' ? <Copo /> : <Icon.Arrow />}</span>
                  <span className="promo-tab__bar" aria-hidden="true">
                    {on && (
                      <span
                        key={`${index}-${art}-${run}`}
                        style={{
                          '--from': art / n,
                          '--to': (art + 1) / n,
                          animationDuration: (n > 1 ? PROMO_ART_DELAY : (p.delay || PROMO_DELAY)) + 'ms',
                        }}
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {zoom && current.gallery && (
          <PromoLightbox
            items={current.gallery}
            current={art}
            onClose={() => setZoom(false)}
            onStep={(dir) => pickArt((art + dir + arts) % arts)}
          />
        )}
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────── Search bar
function SearchBar({ filters, setFilters, resultsCount }) {
  const [open, setOpen] = React.useState(null); // which dropdown
  const ref = React.useRef(null);
  React.useEffect(() => {
    const onDoc = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(null); };
    document.addEventListener('click', onDoc);
    return () => document.removeEventListener('click', onDoc);
  }, []);

  const brandCounts = React.useMemo(() => {
    const c = {};
    BRANDS.forEach(b => c[b] = UNITS.filter(u => u.brand === b).length);
    return c;
  }, []);
  const typeCounts = React.useMemo(() => {
    const c = {};
    TYPES.forEach(t => c[t] = UNITS.filter(u => u.type === t).length);
    return c;
  }, []);
  const branchCounts = React.useMemo(() => {
    const c = {};
    BRANCHES.forEach(b => c[b.name] = UNITS.filter(u => u.branch === b.name).length);
    return c;
  }, []);

  const fieldVal = (key, pretty) => filters[key] ? pretty(filters[key]) : 'Todas';
  const submit = () => {
    document.getElementById('inventario').scrollIntoView({ behavior: 'smooth' });
  };
  const chips = [
    { key: 'featured', label: 'Destacadas', count: UNITS.filter(u => u.featured).length },
    { key: 'new',      label: 'Nuevo ingreso', count: UNITS.filter(u => u.status === 'Nuevo ingreso').length },
    { key: 'offer',    label: 'En oferta', count: UNITS.filter(u => u.status === 'Oferta').length },
    { key: 'warranty', label: 'Con garantía', count: UNITS.filter(u => u.warranty).length },
  ];

  return (
    <section className="search" ref={ref} id="buscador">
      <div className="wrap">
        <div className="search__head">
          <div>
            <div className="eyebrow" style={{ color: 'var(--red)', marginBottom: 10 }}>— Encuentra tu unidad</div>
            <h3 className="search__title">Buscador <em>rápido</em></h3>
          </div>
          <div className="search__count">
            <span className="live"></span>
            <span><strong>{resultsCount}</strong> unidades disponibles hoy</span>
          </div>
        </div>
        <div className="search__grid">
          {/* Brand */}
          <div className={`search__field ${open === 'brand' ? 'is-open' : ''}`} onClick={(e) => { e.stopPropagation(); setOpen(open === 'brand' ? null : 'brand'); }}>
            <label>Marca</label>
            <div className="value">
              <span>{fieldVal('brand', v => v)}</span>
              <span className="chev"><Icon.Chev /></span>
            </div>
            <div className="search__dropdown" onClick={(e) => e.stopPropagation()}>
              <button className={!filters.brand ? 'is-selected' : ''} onClick={() => { setFilters({ ...filters, brand: null }); setOpen(null); }}>
                <span>Todas las marcas</span><span className="count">{UNITS.length}</span>
              </button>
              {BRANDS.map(b => (
                <button key={b} className={filters.brand === b ? 'is-selected' : ''} onClick={() => { setFilters({ ...filters, brand: b }); setOpen(null); }}>
                  <span>{b}</span><span className="count">{brandCounts[b]}</span>
                </button>
              ))}
            </div>
          </div>
          {/* Type */}
          <div className={`search__field ${open === 'type' ? 'is-open' : ''}`} onClick={(e) => { e.stopPropagation(); setOpen(open === 'type' ? null : 'type'); }}>
            <label>Tipo</label>
            <div className="value">
              <span>{fieldVal('type', v => v)}</span>
              <span className="chev"><Icon.Chev /></span>
            </div>
            <div className="search__dropdown" onClick={(e) => e.stopPropagation()}>
              <button className={!filters.type ? 'is-selected' : ''} onClick={() => { setFilters({ ...filters, type: null }); setOpen(null); }}>
                <span>Todos los tipos</span><span className="count">{UNITS.length}</span>
              </button>
              {TYPES.map(t => (
                <button key={t} className={filters.type === t ? 'is-selected' : ''} onClick={() => { setFilters({ ...filters, type: t }); setOpen(null); }}>
                  <span>{t}</span><span className="count">{typeCounts[t] || 0}</span>
                </button>
              ))}
            </div>
          </div>
          {/* Price */}
          <div className={`search__field ${open === 'price' ? 'is-open' : ''}`} onClick={(e) => { e.stopPropagation(); setOpen(open === 'price' ? null : 'price'); }}>
            <label>Precio</label>
            <div className="value">
              <span>{filters.price ? filters.price.label : 'Todos'}</span>
              <span className="chev"><Icon.Chev /></span>
            </div>
            <div className="search__dropdown" onClick={(e) => e.stopPropagation()}>
              <button className={!filters.price ? 'is-selected' : ''} onClick={() => { setFilters({ ...filters, price: null }); setOpen(null); }}>
                <span>Cualquier precio</span><span className="count">{UNITS.length}</span>
              </button>
              {PRICES.map(p => (
                <button key={p.label} className={filters.price?.label === p.label ? 'is-selected' : ''} onClick={() => { setFilters({ ...filters, price: p }); setOpen(null); }}>
                  <span>{p.label}</span>
                  <span className="count">{UNITS.filter(u => u.price >= p.min && u.price < p.max).length}</span>
                </button>
              ))}
            </div>
          </div>
          {/* Branch */}
          <div className={`search__field ${open === 'branch' ? 'is-open' : ''}`} onClick={(e) => { e.stopPropagation(); setOpen(open === 'branch' ? null : 'branch'); }}>
            <label>Sucursal</label>
            <div className="value">
              <span>{fieldVal('branch', v => v)}</span>
              <span className="chev"><Icon.Chev /></span>
            </div>
            <div className="search__dropdown" onClick={(e) => e.stopPropagation()}>
              <button className={!filters.branch ? 'is-selected' : ''} onClick={() => { setFilters({ ...filters, branch: null }); setOpen(null); }}>
                <span>Todas las sucursales</span><span className="count">{UNITS.length}</span>
              </button>
              {BRANCHES.map(b => (
                <button key={b.id} className={filters.branch === b.name ? 'is-selected' : ''} onClick={() => { setFilters({ ...filters, branch: b.name }); setOpen(null); }}>
                  <span>{b.name}</span><span className="count">{branchCounts[b.name] || 0}</span>
                </button>
              ))}
            </div>
          </div>
          <button className="search__submit" onClick={submit}>
            <Icon.Search />
            Buscar unidades
          </button>
        </div>
        <div className="search__chips">
          <span className="eyebrow" style={{ color: 'var(--fog)', alignSelf: 'center', marginRight: 6 }}>Filtros rápidos:</span>
          {chips.map(c => (
            <button key={c.key} className={`search__chip ${filters.quick === c.key ? 'is-active' : ''}`}
              onClick={() => setFilters({ ...filters, quick: filters.quick === c.key ? null : c.key })}>
              {c.label} <span className="count">({c.count})</span>
            </button>
          ))}
          {(filters.brand || filters.type || filters.price || filters.branch || filters.quick) && (
            <button className="search__chip" onClick={() => setFilters({})}>
              × Limpiar todo
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

window.Icon = Icon;
window.Navbar = Navbar;
window.SearchBar = SearchBar;
window.fmtMXN = fmtMXN;
window.fmtMXNnoDec = fmtMXNnoDec;
window.AnimatedCounter = AnimatedCounter;

