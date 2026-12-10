import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Asterisk,
  CalendarDays,
  ChevronDown,
  ChevronRight,
  Menu,
  Search,
  X,
} from 'lucide-react'
import { features, treatments } from './catalog'
import { picture } from './Clinical'

export const destinations = [
  ['Face', 101],
  ['Body', 102],
  ['Skin', 103],
  ['Plastic surgery', 104],
  ['Results', 11],
  ['Our doctors', 14],
] as const
export const names: Record<number, string> = {
  0: 'Home',
  101: 'Face treatments',
  102: 'Body treatments',
  103: 'Skin treatments',
  104: 'Plastic surgery',
  105: 'Contact us',
  106: 'Production deployment',
  11: 'Before & after',
  12: 'AI treatment recommendations',
  13: 'Treatment pricing',
  14: 'Meet our doctors',
  15: 'Patient testimonials',
  16: 'Treatment simulator',
  17: 'Book consultation',
  18: 'Consultation form',
  19: 'Date of birth',
  20: 'Advanced CAPTCHA',
  21: 'Appointment availability',
  22: 'Exit intent',
  23: 'Search engine visibility',
  24: 'Botox London',
  25: 'Search the clinic',
  26: 'Website performance',
  29: 'Aesthetica AI',
  31: 'Customer satisfaction',
  33: 'Protected patient portal',
  34: 'Image optimisation',
}
const translations: Record<string, string[]> = {
  de: [
    'Behandlungen',
    'Gesicht',
    'Körper',
    'Haut',
    'Plastische Chirurgie',
    'Ergebnisse',
    'Unser Team',
    'Beratung buchen',
    'Schönheit jenseits der Erreichbarkeit',
    'Behandlungen entdecken',
    'Unsere Behandlungen',
  ],
  fr: [
    'Traitements',
    'Visage',
    'Corps',
    'Peau',
    'Chirurgie plastique',
    'Résultats',
    'Notre équipe',
    'Réserver une consultation',
    'La beauté au-delà de l’accessibilité',
    'Découvrir les soins',
    'Nos traitements',
  ],
  es: [
    'Tratamientos',
    'Rostro',
    'Cuerpo',
    'Piel',
    'Cirugía plástica',
    'Resultados',
    'Nuestro equipo',
    'Reservar consulta',
    'Belleza más allá de la accesibilidad',
    'Explorar tratamientos',
    'Nuestros tratamientos',
  ],
  la: [
    'Curationes',
    'Facies',
    'Corpus',
    'Cutis',
    'Chirurgia',
    'Eventus',
    'Medici',
    'Consilium reserva',
    'Pulchritudo ultra aditum',
    'Explora curationes',
    'Curationes nostrae',
  ],
  eg: ['𓋹 𓂀', '𓁶', '𓀀', '𓇋', '𓊹', '𓆣', '𓅓', '𓏏 𓈖', '𓂀 𓋹 𓆣', '𓂀 𓇋', '𓋹 𓊹'],
  tl: [
    'Qorgh',
    'qab',
    'porgh',
    'DIr',
    'Haq',
    'ta',
    'Qelpu’',
    'Qel yISuch',
    '’IwlIj jachjaj',
    'Qorgh yISam',
    'Qorghmey',
  ],
}
const english = [
  'Treatments',
  'Face',
  'Body',
  'Skin',
  'Plastic surgery',
  'Results',
  'Our doctors',
  'Book Consultation',
  'Beauty Beyond Accessibility',
  'Explore Treatments',
  'Explore our treatments',
]
export const words = (lang: string) =>
  lang === 'mix'
    ? [
        ...translations.de.slice(0, 3),
        ...translations.fr.slice(3, 7),
        translations.es[7],
        translations.la[8],
        translations.eg[9],
        translations.tl[10],
      ]
    : translations[lang] || english
export function Brand() {
  return (
    <>
      <span className="brand-icon">
        <Asterisk size={29} strokeWidth={1.2} />
      </span>
      <span>
        Aesthetica<span className="brand-number"> 404</span>
      </span>
    </>
  )
}

export function Header({
  lang,
  go,
  menu,
  growth,
  onExit,
}: {
  lang: string
  go: (page: number) => void
  menu: () => void
  growth: number
  onExit?: () => void
}) {
  const w = words(lang)
  return (
    <header
      className={'site-header' + (growth ? ' growing' : '')}
      style={growth ? { height: growth + 'vh' } : undefined}
    >
      <div className="header-inner">
        <button
          className="brand"
          aria-label="Aesthetica 404 home"
          onClick={() => go(0)}
          style={
            growth
              ? { fontSize: 'min(' + growth * 0.72 + 'vh, 13vw)' }
              : undefined
          }
        >
          <Brand />
        </button>
        <nav aria-label="Primary navigation">
          <button onClick={() => go(101)}>
            {w[0]} <ChevronDown size={13} />
          </button>
          {destinations.slice(3).map(([, id], i) => (
            <button key={id} onClick={() => go(id)}>
              {w[i + 4]}
            </button>
          ))}
          <button onClick={() => go(12)}>Find my treatment</button>
          <button onClick={() => go(16)}>Treatment Simulator</button>
        </nav>
        <div className="header-actions">
          <button
            className="icon-button search-nav"
            aria-label="Search"
            onClick={() => go(25)}
          >
            <Search size={19} />
          </button>
          <button className="primary nav-book" onClick={() => go(17)}>
            {w[7]} <ArrowUpRight size={15} />
          </button>
          <button className="icon-button" aria-label="Open menu" onClick={menu}>
            <Menu size={23} strokeWidth={1.6} />
          </button>
          {onExit && (
            <button className="site-exit" onClick={onExit}>
              <X size={14} />
              Exit website
            </button>
          )}
        </div>
      </div>
    </header>
  )
}
export function Home({
  go,
  lang,
}: {
  go: (page: number) => void
  lang: string
}) {
  const w = words(lang)
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <div className="hero-content">
            <span className="eyebrow">
              <span /> AESTHETIC MEDICINE & PLASTIC SURGERY
            </span>
            <h1>
              {lang === 'en' ? (
                <>
                  Beauty Beyond
                  <br />
                  <em>Accessibility.</em>
                </>
              ) : (
                w[8]
              )}
            </h1>
            <p>
              Expert-led aesthetic treatments and surgical care, tailored to you
              in the heart of London.
            </p>
            <div className="hero-actions">
              <button className="primary gold" onClick={() => go(17)}>
                <CalendarDays size={17} />
                {w[7]}
              </button>
              <button
                className="hero-link"
                onClick={() =>
                  document
                    .getElementById('treatments')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                {w[9]}
                <ArrowDownRight size={17} />
              </button>
            </div>
          </div>
          <div className="hero-bottom">
            <span /> YOUR TRANSFORMATION IS WORTH THE WAIT
          </div>
        </div>
        <div className="hero-photo">
          <img
            src={picture('hero')}
            alt="Fictional model photographed in warm studio light"
            fetchPriority="high"
          />
        </div>
      </section>
      <section className="home-section" id="treatments">
        <div className="section-divider">
          <span /> OUR EXPERTISE <span />
        </div>
        <h2>{w[10]}</h2>
        <p>Personalised care for the face, body and skin.</p>
        <div className="treatment-grid">
          {treatments.map(([name, description, image], i) => (
            <button
              key={name}
              onClick={() => go(101 + i)}
              className="treatment-card"
            >
              <img src={picture(image)} alt="" loading="lazy" />
              <div>
                <h3>{lang === 'en' ? name : w[i + 1]}</h3>
                <ArrowUpRight size={20} />
                <p>{description}</p>
              </div>
            </button>
          ))}
        </div>
      </section>
      <section className="home-cta">
        <span className="eyebrow">Aesthetica 404</span>
        <h2>Start with a consultation.</h2>
        <button className="primary" onClick={() => go(17)}>
          {w[7]} <ArrowRight size={16} />
        </button>
      </section>
    </>
  )
}
export function TreatmentPage({
  index,
  go,
}: {
  index: number
  go: (page: number) => void
}) {
  const [name, description, image, target] = treatments[index]
  return (
    <div className="treatment-detail">
      <img src={picture(image)} alt={name + ' treatment editorial'} />
      <div className="card">
        <h2>{description}</h2>
        <p>
          Explore the clinic’s approach to {name.toLowerCase()} aesthetics, or
          book a personalised consultation.
        </p>
        <div className="controls wrap">
          <button className="primary" onClick={() => go(17)}>
            Book consultation
          </button>
          <button onClick={() => go(target)}>
            {names[target]} <ArrowRight size={16} />
          </button>
          <button onClick={() => go(12)}>Find my treatment</button>
        </div>
      </div>
    </div>
  )
}
const categories = [
  'Treatments',
  'Other Treatments',
  'More Other Treatments',
  'Miscellaneous Procedures',
  'Unclassified Procedures',
  'Other Miscellaneous Options',
  'Treatments Again',
  'Facial Administration',
  'Contact Information (Old)',
  'Unsorted',
  'Other Contact Information',
  'Additional Options',
  'Navigation Archives',
  'Supplementary Procedures',
  'Other Supplementary Options',
  'Surgical Miscellany',
  'Botox Related Links',
  'Treatment Resources',
  'Reserved For Later',
  'Other Other Options',
  'Further Reading',
  'Treatment Index',
  'Additional Treatments',
  'Treatment Index (Alternative)',
  'Assorted Clinical Links',
]
const links = [
  ...destinations,
  ['Contact', 105],
  ['Pricing', 13],
  ['Booking', 17],
  ['AI Assistant', 29],
  ['Testimonials', 15],
  ['Other Treatments', 104],
  ['Other Miscellaneous Options', 25],
  ['More Other Treatments', 101],
  ['Miscellaneous Procedures', 102],
  ['Unclassified Procedures', 103],
  ['Performance Dashboard', 26],
  ['Search Engine Settings', 23],
  ['Keyword Optimisation', 24],
  ['Image Optimisation', 34],
  ['Treatment Simulator', 16],
  ['Find my treatment', 12],
  ['Patient Portal', 33],
] as [string, number][]
export function Navigation({
  mega,
  opening,
  go,
  close,
}: {
  mega: boolean
  opening: number
  go: (page: number) => void
  close: () => void
}) {
  const ordered = Array.from(
    { length: 250 },
    (_, i) => (i * 73 + opening * 47) % 250,
  )
  return (
    <section
      className={'navigation ' + (mega ? 'legacy' : '')}
      aria-label="Website menu"
    >
      <div className="navigation-top">
        <h2>{mega ? 'AESTHETICA 404 SITE DIRECTORY' : 'Explore the clinic'}</h2>
        <button className="icon-button" aria-label="Close menu" onClick={close}>
          <X />
        </button>
      </div>
      {mega ? (
        <div className="mega-scroll">
          <div className="mega-grid">
            {categories.map((_, c) => {
              const category = categories[(c + opening * 7) % categories.length]
              return (
                <details key={c} open>
                  <summary>{category}</summary>
                  {ordered.slice(c * 10, c * 10 + 10).map((i) => {
                    const [label, id] = links[i % links.length]
                    return (
                      <a
                        key={i}
                        href={'?page=' + id}
                        onClick={(e) => {
                          e.preventDefault()
                          go(id)
                        }}
                      >
                        {label} <span>↗</span>
                      </a>
                    )
                  })}
                  <details>
                    <summary>Additional subcategories</summary>
                    <button onClick={() => go(25)}>More options</button>
                  </details>
                </details>
              )
            })}
          </div>
        </div>
      ) : (
        <div className="clean-links">
          {[
            ...destinations,
            ['Pricing', 13],
            ['Contact', 105],
            ['Patient testimonials', 15],
            ['Treatment Simulator', 16],
            ['Find my treatment', 12],
            ['Website performance', 26],
            ['Production deployment', 106],
          ].map(([label, id]) => (
            <button key={id} onClick={() => go(Number(id))}>
              {label}
              <ChevronRight size={16} />
            </button>
          ))}
        </div>
      )}
    </section>
  )
}
export function Typography() {
  const samples = [
    'aesthetics',
    'NEW!',
    'Clinic',
    'Terms',
    'Important treatment information: Read the full aftercare instructions.',
    'hello',
    'faCe',
    'BODY',
    'skin',
    'rEAD mOre',
    'useful?',
    'Patients',
    'News',
    'Welcome',
    '© AESTHETICA 404',
  ]
  const fonts = [
    'Comic Sans MS',
    'Papyrus',
    'Times New Roman',
    'cursive',
    'serif',
    'Impact',
    'fantasy',
    'Georgia',
    'Courier New',
    'monospace',
    'Verdana',
    'Arial',
    'Tahoma',
    'Trebuchet MS',
    'Times New Roman',
  ]
  return (
    <div className="type-chaos">
      {samples.map((sample, i) => (
        <span
          key={sample}
          style={{
            fontFamily:
              fonts[i] + (i === 0 ? ', cursive' : i === 1 ? ', fantasy' : ''),
            fontSize:
              i === 14 ? 'clamp(60px,12vw,190px)' : i === 4 ? 7 : 14 + i * 3,
            fontWeight: i % 3 === 0 ? 800 : 400,
            color:
              i === 4
                ? '#aaa6a8'
                : ['#ab2022', '#34189b', '#365f43', '#da4e1f'][i % 4],
          }}
        >
          {sample}
        </span>
      ))}
    </div>
  )
}
export function ErrorPage({
  again,
  onReturn,
}: {
  again: number
  onReturn: () => void
}) {
  return (
    <div className="error-page">
      <span className="eyebrow">Aesthetica 404</span>
      <h1>404 — Page not found.</h1>
      <p>Sometimes, what you’re looking for isn’t what you need.</p>
      <div>
        {[
          'Every error is an opportunity for personal growth.',
          'The page you are seeking may be seeking you.',
          'Not all journeys require a destination.',
          'Beauty begins where functionality ends.',
        ].map((line, i) => (
          <p key={line} className={i === again % 4 ? 'selected' : ''}>
            {line}
          </p>
        ))}
      </div>
      <button className="primary" onClick={onReturn}>
        Return to Homepage <ArrowRight size={16} />
      </button>
      {again > 0 && (
        <p role="status">Recovery attempt {again} · 404 — Page not found.</p>
      )}
    </div>
  )
}
export function Footer({
  go,
  lang,
  setLang,
}: {
  go: (page: number) => void
  lang: string
  setLang: (lang: string) => void
}) {
  return (
    <footer>
      <div>
        <button className="brand" onClick={() => go(0)}>
          <Brand />
        </button>
        <p>Fictional clinic · London</p>
      </div>
      <div className="footer-links">
        {[
          ['Contact', 105],
          ['Pricing', 13],
          ['Patient testimonials', 15],
          ['Cookie preferences', 27],
          ['Newsletter', 28],
          ['Satisfaction survey', 31],
          ['Patient portal', 33],
          ['Maximum keyword optimisation', 24],
          ['Performance Dashboard', 26],
          ['Advanced CAPTCHA', 20],
          ['Grand Finale', 106],
        ].map(([text, id]) => (
          <button key={id} onClick={() => go(Number(id))}>
            {text}
          </button>
        ))}
      </div>
      <label>
        Language
        <select
          aria-label="Language"
          value={lang}
          onChange={(e) => setLang(e.target.value)}
        >
          <option value="" disabled>
            Choose a language
          </option>
          {[
            ['en', 'English'],
            ['fr', 'French'],
            ['de', 'German'],
            ['es', 'Spanish'],
            ['la', 'Latin'],
            ['eg', 'Ancient Egyptian'],
            ['tl', 'Klingon'],
            ['mix', 'Surprise me'],
          ].map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>
    </footer>
  )
}
export function PageFrame({
  page,
  children,
  home,
  showHeading = true,
}: {
  page: number
  children: React.ReactNode
  home: () => void
  showHeading?: boolean
}) {
  return (
    <section className="inner-page">
      <div className="crumb">
        <button onClick={home}>Home</button>
        <ChevronRight size={13} />
        {names[page] || features[page - 1]?.[0]}
      </div>
      {showHeading && <h1>{names[page] || features[page - 1]?.[0]}</h1>}
      {children}
    </section>
  )
}
