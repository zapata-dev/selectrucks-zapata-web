// Selectrucks Zapata — Catalog page components

// Expand units to 24 for realistic catalog
const CAT_UNITS = [
  ...UNITS,
  { id: 13, brand: 'Kenworth',     model: 'T880',       year: 2022, km: '180,000', engine: 'PACCAR MX-13 · 510hp', type: 'Volteo',          price: 1820000, monthly: 42900, branch: 'Monterrey',     featured: true,  warranty: true, status: 'Nuevo ingreso' },
  { id: 14, brand: 'Freightliner', model: 'Columbia',   year: 2017, km: '680,000', engine: 'DD13 · 470hp',        type: 'Tractocamión',    price: 580000,  monthly: 13680, branch: 'León',          featured: false, warranty: true, status: 'Oferta' },
  { id: 15, brand: 'International',model: 'ProStar',    year: 2019, km: '490,000', engine: 'N13 · 450hp',         type: 'Tractocamión',    price: 890000,  monthly: 20990, branch: 'Querétaro',     featured: false, warranty: true, status: 'Disponible' },
  { id: 16, brand: 'Volvo',        model: 'VNL 670',    year: 2020, km: '340,000', engine: 'D13 · 455hp',         type: 'Tractocamión',    price: 1260000, monthly: 29800, branch: 'Guadalajara',   featured: true,  warranty: true, status: 'Disponible' },
  { id: 17, brand: 'Peterbilt',    model: '389',        year: 2018, km: '520,000', engine: 'PACCAR MX-13 · 485hp',type: 'Tractocamión',    price: 1420000, monthly: 33500, branch: 'Tlalnepantla',  featured: false, warranty: true, status: 'Disponible' },
  { id: 18, brand: 'Mack',         model: 'Granite',    year: 2019, km: '380,000', engine: 'MP7 · 405hp',         type: 'Volteo',          price: 980000,  monthly: 23100, branch: 'Aeropuerto',    featured: false, warranty: true, status: 'Disponible' },
  { id: 19, brand: 'Scania',       model: 'G 410',      year: 2020, km: '290,000', engine: 'DC13 · 410hp',        type: 'Camión de carga', price: 1080000, monthly: 25400, branch: 'Tampico',       featured: false, warranty: true, status: 'Disponible' },
  { id: 20, brand: 'Mercedes-Benz',model: 'Axor 2533',  year: 2019, km: '410,000', engine: 'OM457 · 326hp',       type: 'Camión de carga', price: 720000,  monthly: 16980, branch: 'Celaya',        featured: false, warranty: true, status: 'Oferta' },
  { id: 21, brand: 'Kenworth',     model: 'T800',       year: 2021, km: '220,000', engine: 'PACCAR MX-13',        type: 'Pipa',            price: 1550000, monthly: 36500, branch: 'Monterrey',     featured: true,  warranty: true, status: 'Nuevo ingreso' },
  { id: 22, brand: 'Freightliner', model: 'Cascadia',   year: 2021, km: '280,000', engine: 'DD15 · 505hp',        type: 'Tractocamión',    price: 1380000, monthly: 32600, branch: 'Guadalajara',   featured: true,  warranty: true, status: 'Disponible' },
  { id: 23, brand: 'International',model: 'HV Series',  year: 2020, km: '310,000', engine: 'A26 · 430hp',         type: 'Refrigerado',     price: 1150000, monthly: 27100, branch: 'Querétaro',     featured: false, warranty: true, status: 'Disponible' },
  { id: 24, brand: 'Volvo',        model: 'FH 460',     year: 2018, km: '560,000', engine: 'D13 · 460hp',         type: 'Cama baja',       price: 890000,  monthly: 20990, branch: 'Tlalnepantla',  featured: false, warranty: true, status: 'Oferta' },
  { id: 101, brand: 'Freightliner', model: 'Cascadia', year: 2017, km: 'Por confirmar', engine: 'Por confirmar', type: 'Tractocamión', price: null, monthly: null, branch: 'Guadalajara Zapopan', featured: false, warranty: true, status: 'Disponible', promo: true, image: 'assets/promo-especial/01-cascadia-2017-zapopan.webp' },
  { id: 102, brand: 'Freightliner', model: 'Cascadia', year: 2017, km: 'Por confirmar', engine: 'Por confirmar', type: 'Tractocamión', price: null, monthly: null, branch: 'Tlalnepantla', featured: false, warranty: true, status: 'Disponible', promo: true, image: 'assets/promo-especial/02-cascadia-2017-tlalnepantla.webp' },
  { id: 103, brand: 'Freightliner', model: 'Cascadia', year: 2012, km: 'Por confirmar', engine: 'Por confirmar', type: 'Tractocamión', price: null, monthly: null, branch: 'Guadalajara Zapopan', featured: false, warranty: true, status: 'Disponible', promo: true, image: 'assets/promo-especial/03-cascadia-2012-zapopan.webp' },
  { id: 104, brand: 'Freightliner', model: 'Cascadia', year: 2021, km: 'Por confirmar', engine: 'Por confirmar', type: 'Tractocamión', price: null, monthly: null, branch: 'Guadalajara Zapopan', featured: false, warranty: true, status: 'Disponible', promo: true, image: 'assets/promo-especial/04-cascadia-2021-zapopan.webp' },
  { id: 105, brand: 'International', model: 'LT Hi Rise Euro', year: 2022, km: 'Por confirmar', engine: 'Por confirmar', type: 'Tractocamión', price: null, monthly: null, branch: 'Guadalajara Zapopan', featured: false, warranty: true, status: 'Disponible', promo: true, image: 'assets/promo-especial/05-lt-hi-rise-euro-2022-zapopan.webp' },
  { id: 106, brand: 'Volvo', model: 'VNL64T', year: 2019, km: 'Por confirmar', engine: 'Por confirmar', type: 'Tractocamión', price: null, monthly: null, branch: 'Guadalajara Zapopan', featured: false, warranty: true, status: 'Disponible', promo: true, image: 'assets/promo-especial/06-vnl64t-2019-zapopan.webp' },
  { id: 107, brand: 'Freightliner', model: 'Cascadia', year: 2018, km: 'Por confirmar', engine: 'Por confirmar', type: 'Tractocamión', price: null, monthly: null, branch: 'Guadalajara Zapopan', featured: false, warranty: true, status: 'Disponible', promo: true, image: 'assets/promo-especial/07-cascadia-2018-zapopan.webp' },
  { id: 108, brand: 'Freightliner', model: 'Cascadia', year: 2020, km: 'Por confirmar', engine: 'Por confirmar', type: 'Tractocamión', price: null, monthly: null, branch: 'Querétaro', featured: false, warranty: true, status: 'Disponible', promo: true, image: 'assets/promo-especial/08-cascadia-2020-queretaro.webp' },
  { id: 110, brand: 'Caja', model: 'refrigerada', year: 2019, km: 'Por confirmar', engine: 'Por confirmar', type: 'Refrigerado', price: null, monthly: null, branch: 'León', featured: false, warranty: true, status: 'Disponible', promo: true, image: 'assets/promo-especial/09-caja-refrigerada-2019-leon.webp' },
  { id: 111, brand: 'Freightliner', model: 'Cascadia', year: 2016, km: 'Por confirmar', engine: 'Por confirmar', type: 'Tractocamión', price: null, monthly: null, branch: 'Tlalnepantla', featured: false, warranty: true, status: 'Disponible', promo: true, image: 'assets/promo-especial/10-cascadia-2016-tlalnepantla.webp' },
];

function FilterGroup({ title, children, defaultOpen = true }) {
  const [open, setOpen] = React.useState(defaultOpen);
  return (
    <div className={`filter-group ${open ? '' : 'is-collapsed'}`}>
      <div className="filter-group__head" onClick={() => setOpen(!open)}>
        <h3>{title}</h3>
        <span className="toggle"><Icon.Chev /></span>
      </div>
      <div className="filter-group__body">{children}</div>
    </div>
  );
}

function CheckOpt({ checked, onChange, label, count, logo }) {
  return (
    <label className="fopt">
      <input type="checkbox" checked={checked} onChange={onChange} />
      <span className="fopt__box"></span>
      {logo && (
        <span className="filter-brand-logo">
          <img src={logo} alt="" className="filter-brand-logo__img"
            onError={(e) => { e.target.closest('.filter-brand-logo').style.display = 'none'; }} />
        </span>
      )}
      <span className="fopt__label">{label}</span>
      <span className="fopt__count">{count}</span>
    </label>
  );
}

// ─── Filtros de rango: año, precio y kilometraje ─────────────────────────────
// Los tres tienen dos listas «Desde / Hasta». Año lleva además el botón «Cualquiera» y precio la barra
// deslizable. Para cambiar los saltos de las listas (step), edita RANGOS. Los límites salen del inventario,
// así que se ajustan solos cuando cambian las unidades.
const kmNum = (s) => parseInt(String(s).replace(/[,]/g, ''), 10);
const fmtMoney = (v) => '$' + v.toLocaleString('es-MX');
const fmtKm = (v) => v.toLocaleString('es-MX') + ' km';
const datos = (fn) => CAT_UNITS.map(fn).filter((n) => Number.isFinite(n));
const bajar = (v, paso) => Math.floor(v / paso) * paso;
const subir = (v, paso) => Math.ceil(v / paso) * paso;

const RANGOS = {
  year: {
    title: 'Año del modelo', step: 1, format: (v) => String(v),
    min: Math.min(...datos((u) => u.year)), max: Math.max(...datos((u) => u.year)),
    cualquiera: true,
  },
  price: {
    title: 'Precio', step: 50000, format: fmtMoney,
    min: bajar(Math.min(...datos((u) => u.price)), 50000), max: subir(Math.max(...datos((u) => u.price)), 50000),
    barra: true,
  },
  km: {
    title: 'Kilometraje', step: 50000, format: fmtKm,
    min: 0, max: subir(Math.max(...datos((u) => kmNum(u.km))), 50000),
  },
};
// Sin filtro: el rango completo
const rangoCompleto = (key) => [RANGOS[key].min, RANGOS[key].max];
const esCompleto = (key, v) => !v || (v[0] <= RANGOS[key].min && v[1] >= RANGOS[key].max);
// Una unidad sin dato (por ejemplo, km «Por confirmar») no se oculta
const enRango = (key, n, v) => {
  if (!Number.isFinite(n) || esCompleto(key, v)) return true;
  return n >= v[0] && n <= v[1];
};

function RangePicker({ k, value, onChange }) {
  const r = RANGOS[k];
  const [lo, hi] = value;
  const opciones = [];
  for (let v = r.min; v <= r.max; v += r.step) opciones.push(v);
  const completo = lo === r.min && hi === r.max;
  const loPct = ((lo - r.min) / (r.max - r.min)) * 100;
  const hiPct = ((hi - r.min) / (r.max - r.min)) * 100;
  return (
    <div className="rango">
      {r.cualquiera && (
        <div className="rango__rapidos">
          <button type="button" className={`rango__pill ${completo ? 'is-on' : ''}`}
            aria-pressed={completo} onClick={() => onChange([r.min, r.max])}>Cualquiera</button>
        </div>
      )}
      {r.barra && (
        <div className="range__track rango__barra">
          <div className="range__fill" style={{ left: loPct + '%', right: (100 - hiPct) + '%' }}></div>
          <input type="range" className="range__input" min={r.min} max={r.max} step={r.step} value={lo}
            aria-label={`${r.title} mínimo`}
            onChange={(e) => onChange([Math.min(+e.target.value, hi), hi])} />
          <input type="range" className="range__input" min={r.min} max={r.max} step={r.step} value={hi}
            aria-label={`${r.title} máximo`}
            onChange={(e) => onChange([lo, Math.max(+e.target.value, lo)])} />
        </div>
      )}
      <div className="rango__selects">
        <label className="rango__sel">
          <span>Desde</span>
          <select value={lo} aria-label={`${r.title} desde`}
            onChange={(e) => { const v = +e.target.value; onChange([v, Math.max(v, hi)]); }}>
            {opciones.map((v) => <option key={v} value={v}>{r.format(v)}</option>)}
          </select>
        </label>
        <label className="rango__sel">
          <span>Hasta</span>
          <select value={hi} aria-label={`${r.title} hasta`}
            onChange={(e) => { const v = +e.target.value; onChange([Math.min(lo, v), v]); }}>
            {opciones.map((v) => <option key={v} value={v}>{r.format(v)}</option>)}
          </select>
        </label>
      </div>
    </div>
  );
}

function FiltersPanel({ filters, setFilters, onClose, mobileOpen, onApply, resultCount }) {
  const toggle = (key, v) => {
    const cur = filters[key] || [];
    setFilters({ ...filters, [key]: cur.includes(v) ? cur.filter(x => x !== v) : [...cur, v] });
  };
  const clearAll = () => setFilters({
    brand: [], type: [], branch: [],
    year: rangoCompleto('year'), price: rangoCompleto('price'), km: rangoCompleto('km'),
  });
  const brandCounts = {};
  BRANDS.forEach(b => brandCounts[b] = CAT_UNITS.filter(u => u.brand === b).length);
  const typeCounts = {};
  TYPES.forEach(t => typeCounts[t] = CAT_UNITS.filter(u => u.type === t).length);
  const branchCounts = {};
  BRANCHES.forEach(b => branchCounts[b.name] = CAT_UNITS.filter(u => u.branch === b.name).length);

  return (
    <aside className={`filters ${mobileOpen ? 'is-open' : ''}`}>
      <div className="filters__head">
        <h2>◆ Filtros</h2>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <button className="filters__clear" onClick={clearAll}>Limpiar</button>
          <button className="filters__close show-mobile" onClick={onClose} aria-label="Cerrar"><Icon.Close /></button>
        </div>
      </div>

      {/* Orden: año, precio y kilometraje primero; luego tipo de unidad, marca y sucursal */}
      {['year', 'price', 'km'].map((k) => (
        <FilterGroup key={k} title={RANGOS[k].title}>
          <RangePicker k={k} value={filters[k] || rangoCompleto(k)}
            onChange={(v) => setFilters({ ...filters, [k]: v })} />
        </FilterGroup>
      ))}

      <FilterGroup title="Tipo de unidad">
        {TYPES.map(t => (
          <CheckOpt key={t} label={t} count={typeCounts[t] || 0}
            checked={(filters.type || []).includes(t)}
            onChange={() => toggle('type', t)} />
        ))}
      </FilterGroup>

      <FilterGroup title="Marca">
        {BRANDS.map(b => {
          const slug = b.toLowerCase().replace(/[\s]+/g, '-').replace(/[^a-z0-9-]/g, '');
          return (
            <CheckOpt key={b} label={b} count={brandCounts[b]}
              checked={(filters.brand || []).includes(b)}
              onChange={() => toggle('brand', b)}
              logo={`assets/logos/${slug}.png`} />
          );
        })}
      </FilterGroup>

      <FilterGroup title="Sucursal">
        {BRANCHES.map(b => (
          <CheckOpt key={b.id} label={b.name} count={branchCounts[b.name] || 0}
            checked={(filters.branch || []).includes(b.name)}
            onChange={() => toggle('branch', b.name)} />
        ))}
      </FilterGroup>

      <div className="filters__apply">
        <button className="filters__apply-btn" onClick={onApply}>
          Aplicar filtros <Icon.Arrow />
        </button>
        <small>{resultCount} unidades coinciden</small>
      </div>
    </aside>
  );
}

function SortDropdown({ value, onChange }) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef(null);
  const OPTIONS = [
    { id: 'relevant', label: 'Más relevantes' },
    { id: 'price-asc', label: 'Precio: menor a mayor' },
    { id: 'price-desc', label: 'Precio: mayor a menor' },
    { id: 'year-desc', label: 'Año: más nuevo primero' },
    { id: 'year-asc', label: 'Año: más antiguo primero' },
    { id: 'km-asc', label: 'Kilometraje: menor primero' },
  ];
  React.useEffect(() => {
    const onDoc = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('click', onDoc);
    return () => document.removeEventListener('click', onDoc);
  }, []);
  const current = OPTIONS.find(o => o.id === value);
  return (
    <div className={`results__sort ${open ? 'is-open' : ''}`} ref={ref}>
      <button className="results__sort-btn" onClick={() => setOpen(!open)}>
        <span><span className="lbl">Ordenar:</span> {current.label}</span>
        <Icon.Chev />
      </button>
      <div className="results__sort-menu">
        {OPTIONS.map(o => (
          <button key={o.id} className={value === o.id ? 'is-active' : ''} onClick={() => { onChange(o.id); setOpen(false); }}>
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function GridIcon() { return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>; }
function ListIcon() { return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>; }

function Pager({ page, pages, onPage }) {
  const nums = [];
  for (let i = 1; i <= pages; i++) {
    if (i === 1 || i === pages || Math.abs(i - page) <= 1) nums.push(i);
    else if (i === 2 || i === pages - 1) nums.push('...');
  }
  const unique = nums.filter((n, i) => !(n === '...' && nums[i-1] === '...'));
  return (
    <div className="pager">
      <div className="pager__info">Página <strong>{page}</strong> de <strong>{pages}</strong></div>
      <div className="pager__nav">
        <button disabled={page === 1} onClick={() => onPage(page - 1)}>← Anterior</button>
        {unique.map((n, i) => n === '...'
          ? <span key={'d'+i} className="dots">···</span>
          : <button key={n} className={n === page ? 'is-active' : ''} onClick={() => onPage(n)}>{n}</button>
        )}
        <button disabled={page === pages} onClick={() => onPage(page + 1)}>Siguiente →</button>
      </div>
    </div>
  );
}

function Catalog({ onContact }) {
  // Abre sin rangos puestos, para que se vean todas las unidades.
  // ?promo=especial abre el inventario con los modelos de la Promoción especial.
  const [filters, setFilters] = React.useState(() => ({
    brand: [], type: [], branch: [],
    year: rangoCompleto('year'), price: rangoCompleto('price'), km: rangoCompleto('km'),
    promo: new URLSearchParams(window.location.search).get('promo') === 'especial',
  }));
  const [sort, setSort] = React.useState('relevant');
  const [view, setView] = React.useState('grid');
  const [page, setPage] = React.useState(1);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const perPage = 12;

  const parsedKm = kmNum;

  const filtered = React.useMemo(() => {
    let list = CAT_UNITS.filter(u => {
      if (filters.promo && !u.promo) return false;
      if (filters.brand?.length && !filters.brand.includes(u.brand)) return false;
      if (filters.type?.length && !filters.type.includes(u.type)) return false;
      if (filters.branch?.length && !filters.branch.includes(u.branch)) return false;
      if (!enRango('year', u.year, filters.year)) return false;
      if (!enRango('price', u.price, filters.price)) return false;
      if (!enRango('km', parsedKm(u.km), filters.km)) return false;
      return true;
    });
    if (sort === 'price-asc') list.sort((a,b) => (a.price || 0) - (b.price || 0));
    if (sort === 'price-desc') list.sort((a,b) => (b.price || 0) - (a.price || 0));
    if (sort === 'year-desc') list.sort((a,b) => b.year - a.year);
    if (sort === 'year-asc') list.sort((a,b) => a.year - b.year);
    if (sort === 'km-asc') list.sort((a,b) => parsedKm(a.km) - parsedKm(b.km));
    return list;
  }, [filters, sort]);

  const pages = Math.max(1, Math.ceil(filtered.length / perPage));
  const current = filtered.slice((page - 1) * perPage, page * perPage);
  React.useEffect(() => { setPage(1); }, [filters, sort]);

  // Active chips
  const chips = [];
  if (filters.promo) chips.push({ key: 'promo', label: 'Promoción especial · ' + CAT_UNITS.filter(u => u.promo).length + ' modelos', remove: () => setFilters({ ...filters, promo: false }) });
  ['year', 'price', 'km'].forEach((k) => {
    const v = filters[k];
    if (esCompleto(k, v)) return;
    const r = RANGOS[k];
    chips.push({ key: k, label: `${r.title}: ${r.format(v[0])} – ${r.format(v[1])}`, remove: () => setFilters({ ...filters, [k]: rangoCompleto(k) }) });
  });
  (filters.brand || []).forEach(v => chips.push({ key: 'brand-' + v, label: v, remove: () => setFilters({ ...filters, brand: filters.brand.filter(x => x !== v) }) }));
  (filters.type || []).forEach(v => chips.push({ key: 'type-' + v, label: v, remove: () => setFilters({ ...filters, type: filters.type.filter(x => x !== v) }) }));
  (filters.branch || []).forEach(v => chips.push({ key: 'branch-' + v, label: v, remove: () => setFilters({ ...filters, branch: filters.branch.filter(x => x !== v) }) }));

  return (
    <>
      <section className="catalog">
        <div className="catalog__header">
          <div className="wrap">
            <nav className="catalog__crumbs">
              <a href="Selectrucks Zapata - Home.html">Inicio</a>
              <span className="sep">/</span>
              <span className="current">Inventario</span>
            </nav>
            <div className="catalog__header-row">
              <div>
                <h1>Inventario <em>completo</em></h1>
                <p><strong>Más de 300</strong> unidades verificadas - <strong>10</strong> sucursales - Actualizado hoy</p>
              </div>
            </div>
          </div>
        </div>

        <div className="catalog__body">
          <div className="wrap">
            <div className="catalog__grid">
              <FiltersPanel
                filters={filters}
                setFilters={setFilters}
                mobileOpen={mobileOpen}
                onClose={() => setMobileOpen(false)}
                onApply={() => setMobileOpen(false)}
                resultCount={filtered.length}
              />

              <div className="results">
                <div className="results__toolbar">
                  <div className="results__count">
                    <strong>{filtered.length}</strong>
                    <span>resultados</span>
                  </div>
                  <div className="results__tools">
                    <SortDropdown value={sort} onChange={setSort} />
                    <div className="results__view">
                      <button className={view === 'grid' ? 'is-active' : ''} onClick={() => setView('grid')} aria-label="Cuadrícula"><GridIcon /></button>
                      <button className={view === 'list' ? 'is-active' : ''} onClick={() => setView('list')} aria-label="Lista"><ListIcon /></button>
                    </div>
                  </div>
                </div>

                <div className="inv-fin-banner">
                  <div className="inv-fin-banner__content">
                    <div className="inv-fin-banner__accent" aria-hidden="true">$</div>
                    <div>
                      <p className="inv-fin-banner__eyebrow">Financiamiento disponible</p>
                      <h3 className="inv-fin-banner__title">¿Necesitas financiamiento?</h3>
                      <p className="inv-fin-banner__sub">Evaluamos opciones de pago adaptadas a tu operación. Sin compromiso.</p>
                    </div>
                  </div>
                  <ul className="inv-fin-banner__benefits">
                    <li><span>✓</span> Asesoría personalizada</li>
                    <li><span>✓</span> Opciones flexibles de pago</li>
                    <li><span>✓</span> Acompañamiento en el proceso</li>
                  </ul>
                  <div className="inv-fin-banner__cta-col">
                    <a href="Selectrucks%20Zapata%20-%20Financiamiento.html"
                       className="btn btn--red inv-fin-banner__cta"
                       data-event="finance_cta_click"
                       data-source="inventory_banner"
                       data-intent="financing">
                      Hablar con un asesor
                    </a>
                    <p className="inv-fin-banner__note">Con respaldo de Daimler Financial Services</p>
                  </div>
                </div>

                {chips.length > 0 && (
                  <div className="results__active">
                    {chips.map(c => (
                      <span key={c.key} className="results__active-chip">
                        {c.label}
                        <button onClick={c.remove} aria-label="Quitar">×</button>
                      </span>
                    ))}
                  </div>
                )}

                {current.length === 0 ? (
                  <div style={{ padding: '80px 20px', textAlign: 'center', background: 'var(--graphite)' }}>
                    <Icon.Truck />
                    <h3 style={{ fontFamily: 'League Spartan', fontSize: 28, marginTop: 16 }}>Sin resultados</h3>
                    <p style={{ color: 'var(--fog)', marginTop: 8 }}>Ajusta los filtros para ver más unidades.</p>
                  </div>
                ) : (
                  <>
                    <div className={`catalog__cards ${view === 'list' ? 'is-list' : ''}`}>
                      {current.map(u => <UnitCard key={u.id} unit={u} onQuote={onContact} />)}
                    </div>
                    <Pager page={page} pages={pages} onPage={(p) => { setPage(p); window.scrollTo({ top: 0, behavior: 'smooth' }); }} />
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <button className="mobile-filter-btn" onClick={() => setMobileOpen(true)}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
        Filtrar
        {chips.length > 0 && <span className="dot">{chips.length}</span>}
      </button>
    </>
  );
}

window.Catalog = Catalog;


