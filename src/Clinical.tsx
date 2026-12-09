import { useState } from 'react'
import { ArrowLeft, ArrowRight, RotateCcw, Sparkles, Star, Undo2 } from 'lucide-react'

export const picture = (name: string) => '/images/' + name + '.webp'

export function Gallery() {
  const [slide, setSlide] = useState(50)
  return (
    <>
      <div className="gallery">
        {['before', 'after'].map((name) => (
          <figure key={name}>
            <div>
              <img
                src={picture(name)}
                style={{
                  transform:
                    'translateX(' + (slide - 50) * 0.45 + '%) scale(1.46)',
                }}
                alt={
                  name === 'before'
                    ? 'Polished fictional model'
                    : 'The same fictional model with dishevelled hair'
                }
              />
            </div>
            <figcaption>{name}</figcaption>
          </figure>
        ))}
      </div>
      <label className="range">
        Slide to compare{' '}
        <input
          type="range"
          value={slide}
          onChange={(e) => setSlide(+e.target.value)}
        />
      </label>
    </>
  )
}

const recommendations: Record<string, string> = {
  Wrinkles: 'Hair transplant',
  'Hair loss': 'Breast augmentation',
  'Double chin': 'Teeth whitening',
  'Lip volume': 'Knee replacement',
  'Tired appearance': 'Go to bed',
  'Dry skin': 'Purchase a humidifier',
  Acne: 'Clear your browser cookies',
}
export function AI() {
  const [concern, setConcern] = useState('Wrinkles')
  const [result, setResult] = useState('')
  return (
    <div className="card staged">
      <Sparkles />
      <p>Tell us what you’d like to address.</p>
      <label>
        Your concern
        <select value={concern} onChange={(e) => setConcern(e.target.value)}>
          {Object.keys(recommendations).map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </label>
      <button
        className="primary"
        onClick={() => setResult(recommendations[concern])}
      >
        Get recommendation
      </button>
      {result && (
        <div className="result" aria-live="polite">
          <span className="eyebrow">99.9% confidence</span>
          <h2>{result}</h2>
          <p>Fictional demonstration. For entertainment only.</p>
        </div>
      )}
    </div>
  )
}

const charges = [
  ['Treatment', 1],
  ['Doctor attendance fee', 180],
  ['Needle activation fee', 75],
  ['Clinical chair rental', 60],
  ['Facial symmetry surcharge', 120],
  ['Website booking fee', 49],
  ['Christmas decoration contribution', 25],
] as const
export function Pricing() {
  const [open, setOpen] = useState(false)
  return (
    <div className="card staged">
      <h2>Botox — From £1*</h2>
      <button className="primary" onClick={() => setOpen(!open)}>
        {open ? 'Hide' : 'View'} pricing details
      </button>
      {open && (
        <>
          <dl className="ledger">
            {charges.map(([name, amount]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>£{amount}</dd>
              </div>
            ))}
            <div>
              <dt>Total</dt>
              <dd>£510</dd>
            </div>
          </dl>
          <details>
            <summary>Additional pricing information</summary>
            <p>Additional fees may apply when additional fees are applied.</p>
          </details>
        </>
      )}
    </div>
  )
}
const doctors = [
  [
    'Jonathan Face',
    'MD, PhD, HTML, CSS, PDF',
    'Senior Consultant in Advanced Facial Downloading',
  ],
  ['Oliver Frame', 'MD, MBA, JPEG', 'Consultant in Responsive Rhinoplasty'],
  ['Hugh Forehead', 'PhD, USB, Wi-Fi Certified', 'Head of Facial Optimisation'],
  ['Arthur Cache', 'MD, CSS, JPEG', 'Director of Clinical Cache Management'],
  ['Miles Gloss', 'MD, PDF, MBA', 'Senior Specialist in Wrinkle Compression'],
  ['Sebastian Upload', 'MD, HTML, USB', 'Lead Consultant in Aesthetic Uploads'],
]
export function Doctors() {
  return (
    <div className="doctor-grid">
      {doctors.map(([name, quals, role], i) => (
        <article key={name} className="card">
          <div className="portrait">
            <img
              className={'doctor-' + i}
              src={picture('doctor')}
              alt={'Fictional portrait of Dr. ' + name}
            />
          </div>
          <div className="card-copy">
            <h2>Dr. {name}</h2>
            <p>{quals}</p>
            <p>{role}</p>
          </div>
        </article>
      ))}
    </div>
  )
}
const reviews = [
  'I’ve been trying to book an appointment since 2021. Looking forward to eventually becoming a patient.',
  'The website made me feel young again. It reminded me of the internet in 1998.',
  'I wanted Botox, but after navigating the website, I developed three additional wrinkles.',
  'I spent 45 minutes looking for the contact number. Excellent opportunity to practise mindfulness.',
  'The booking button was surprisingly fast. I couldn’t catch it.',
]
export function Reviews() {
  const [index, setIndex] = useState(0)
  return (
    <div className="card review">
      <div className="stars" aria-label="Five stars">
        {Array.from({ length: 5 }, (_, i) => (
          <Star key={i} size={19} fill="currentColor" />
        ))}
      </div>
      <blockquote>“{reviews[index]}”</blockquote>
      <p>100% patient satisfaction</p>
      <div className="controls">
        <button
          aria-label="Previous review"
          onClick={() => setIndex((index + 4) % 5)}
        >
          <ArrowLeft />
        </button>
        <span>{index + 1} / 5</span>
        <button
          aria-label="Next review"
          onClick={() => setIndex((index + 1) % 5)}
        >
          <ArrowRight />
        </button>
      </div>
    </div>
  )
}

const procedures = [
  'Botox',
  'Lip fillers',
  'Facelift',
  'Rhinoplasty',
  'Cheek fillers',
]
const rhinoplastyShapes = [
  'M210 197L192 233H228Z', // Triangle
  'M226 218a16 16 0 1 0-32 0 16 16 0 1 0 32 0Z', // Circle
  'M210 194a11 24 0 1 0 0 48 11 24 0 1 0 0-48Z', // Oval
  'M210 199V235', // Vertical line
  'M210 194L225 217L210 240L195 217Z', // Diamond
]

export function Simulator() {
  const [effects, setEffects] = useState<number[]>([])
  const count = (n: number) => effects.filter((effect) => effect === n).length
  const lift = Math.min(48, count(2) * 22)
  const mouthY = 266 - lift * 0.65
  const rhinoplasties = count(3)
  const nosePath = rhinoplasties
    ? rhinoplastyShapes[(rhinoplasties - 1) % rhinoplastyShapes.length]
    : 'M207 199L198 231Q210 240 222 231'
  return (
    <div className="simulator">
      <svg
        viewBox="0 0 420 420"
        role="img"
        aria-label="Interactive illustrated fictional face"
      >
        <rect width="420" height="420" rx="8" fill="#eee4d5" />
        <g>
          <path
            d={`M115 399Q119 351 177 342L185 ${293 - lift}H235L244 342Q301 352 305 399Z`}
            fill="#b6816d"
          />
          <ellipse
            cx="210"
            cy={197 - count(0) * 9 - lift / 2}
            rx="91"
            ry={119 + count(0) * 12 - lift / 2}
            fill="#4d3734"
          />
          <ellipse
            cx="210"
            cy={212 - count(0) * 8 - lift / 2}
            rx="78"
            ry={103 + count(0) * 8 - lift / 2}
            fill="#dba48b"
          />
          <path
            d="M150 179q17-11 35 0m49 0q17-11 35 0"
            fill="none"
            stroke="#523934"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <ellipse cx="171" cy="197" rx="12" ry="7" fill="#fff5e7" />
          <ellipse cx="249" cy="197" rx="12" ry="7" fill="#fff5e7" />
          <circle cx="171" cy="197" r="5" fill="#41423c" />
          <circle cx="249" cy="197" r="5" fill="#41423c" />
          <circle
            cx="155"
            cy={237 - lift}
            r={13 + count(4) * 8}
            fill="#c77676"
            opacity=".7"
          />
          <circle
            cx="265"
            cy={237 - lift}
            r={13 + count(4) * 8}
            fill="#c77676"
            opacity=".7"
          />
          <path
            d={nosePath}
            fill="none"
            stroke="#985d55"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <ellipse
            cx="210"
            cy={mouthY}
            rx={21 + count(1) * 8}
            ry={8 + count(1) * 6}
            fill="#a45261"
          />
          <path
            d={`M192 ${mouthY}q18 6 36 0`}
            fill="none"
            stroke="#723743"
            strokeWidth="2"
          />
        </g>
      </svg>
      <div>
        <h2>Design your transformation</h2>
        <p>Apply as many treatments as you like. Effects accumulate.</p>
        <div className="controls wrap">
          {procedures.map((name, i) => (
            <button
              key={name}
              onClick={() => setEffects((applied) => [...applied, i])}
            >
              {name}
            </button>
          ))}
        </div>
        <div className="controls wrap simulator-history">
          <button
            type="button"
            disabled={!effects.length}
            onClick={() => setEffects((applied) => applied.slice(0, -1))}
          >
            <Undo2 size={16} aria-hidden="true" />
            Undo
          </button>
          <button
            type="button"
            disabled={!effects.length}
            onClick={() => setEffects([])}
          >
            <RotateCcw size={16} aria-hidden="true" />
            Reset
          </button>
        </div>
        <p role="status">
          {effects.length
            ? 'Latest treatment: ' +
              procedures[effects.at(-1)!] +
              ' · ' +
              effects.length +
              ' applied'
            : 'No treatments applied yet.'}
        </p>
      </div>
    </div>
  )
}
