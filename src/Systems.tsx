import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { Check, Shield, Wifi, X } from 'lucide-react'
import { consent } from './catalog'
import { picture } from './Clinical'
import { Dropdown } from './Dropdown'

export function Consent({ done }: { done: () => void }) {
  const [step, setStep] = useState(0)
  return (
    <>
      <span className="eyebrow">
        <Shield size={14} /> Secure entry · Step {step + 1} of{' '}
        {step < 4 ? 8 : step < 8 ? 12 : 10}
      </span>
      <h2>{consent[step][0]}</h2>
      <button
        className="primary"
        onClick={() => (step === 9 ? done() : setStep(step + 1))}
      >
        {consent[step][1]}
      </button>
    </>
  )
}
const loadValues = [0, 35, 78, 99, 99.1, 99.2, 12, 87, 103, 103]
const loadText = [
  'Optimising the optimisation process…',
  'Loading the loading screen…',
  'Downloading high-resolution whitespace…',
  'Contacting the developer…',
  'Waiting for stakeholder approval…',
  'Compressing uncompressed files…',
  'Rechecking the previous percentage…',
  'Estimated time remaining: 3–5 business days.',
  'Estimated time remaining: 3–5 business days.',
  'Calculating remaining loading time…',
]
export function Loading({ done }: { done: () => void }) {
  const [step, setStep] = useState(0)
  useEffect(() => {
    const timer = setTimeout(
      () => (step === 9 ? done() : setStep(step + 1)),
      step === 9 ? 1600 : 820,
    )
    return () => clearTimeout(timer)
  }, [step, done])
  return (
    <>
      <span className="eyebrow">Aesthetica 404 · Starting up</span>
      <h2>
        {step === 9
          ? 'Calculating remaining loading time…'
          : loadValues[step] + '%'}
      </h2>
      <progress max={103} value={loadValues[step]} />
      <p role="status">{loadText[step]}</p>
    </>
  )
}
export function Speed({ done }: { done: () => void }) {
  const [chosen, setChosen] = useState(-1)
  return (
    <>
      <span className="eyebrow">
        <Wifi size={15} /> Connection preferences
      </span>
      <h2>Select your internet connection speed</h2>
      <div className="controls wrap">
        {['Slow', 'Medium', 'Fast', 'Extremely fast'].map((speed, i) => (
          <button
            key={speed}
            aria-pressed={chosen === i}
            onClick={() => setChosen(i)}
          >
            {speed}
          </button>
        ))}
      </div>
      {chosen >= 0 && (
        <div className="result">
          <p>
            {chosen >= 2
              ? 'Fast internet detected. Additional high-resolution assets have been enabled to maximise utilisation of your available bandwidth.'
              : 'Your personalised download has been prepared.'}
          </p>
          <strong>
            Simulated download:{' '}
            {['25 MB', '480 MB', '4.7 GB', '847 GB'][chosen]}
          </strong>
          <p>
            <button className="primary" onClick={done}>
              Continue
            </button>
          </p>
        </div>
      )}
    </>
  )
}
export function Closed({ reopen }: { reopen: () => void }) {
  const [seconds, setSeconds] = useState(43 * 60)
  useEffect(() => {
    const t = setInterval(() => setSeconds((s) => Math.max(0, s - 1)), 1000)
    return () => clearInterval(t)
  }, [])
  useEffect(() => {
    if (!seconds) reopen()
  }, [seconds, reopen])
  return (
    <div className="closed">
      <span className="eyebrow">Digital reception</span>
      <h1>
        Sorry, website closed for lunch <span aria-hidden="true">🍽️</span>
      </h1>
      <p>
        Opening hours · 9 AM–5 PM
        <br />
        Lunch break · 12 PM–2 PM
      </p>
      <p>Our website is currently enjoying its legally mandated lunch break.</p>
      <strong>
        Reopens in {new Date(seconds * 1000).toISOString().slice(11, 19)}
      </strong>
      <div className="closed-actions">
        <button className="primary" onClick={reopen}>
          Wake up the server admin
        </button>
      </div>
    </div>
  )
}
const cookieNames = [
  'Essential cookies',
  'Emotionally essential cookies',
  'Cookies for future cookies',
  'Cookie preference cookies',
  'Christmas cookies',
  'Cookies monitoring rejection of other cookies',
]
export function Cookies({ close }: { close: () => void }) {
  const [mode, setMode] = useState('summary')
  const [count, setCount] = useState(0)
  return (
    <>
      <span className="eyebrow">Consent management</span>
      <h2>
        {
          {
            summary: 'Your cookie preferences',
            manage: '347 individual cookie preferences',
            reject: 'Why do you want to damage your browsing experience?',
            accept: 'Would you like additional premium cookies?',
          }[mode]
        }
      </h2>
      {mode === 'summary' && (
        <>
          <p>
            We use cookies to support the website and its emotional wellbeing.
          </p>
          <div className="controls wrap">
            <button className="primary" onClick={() => setMode('accept')}>
              Accept All
            </button>
            <button onClick={() => setMode('reject')}>Reject All</button>
            <button onClick={() => setMode('manage')}>
              Manage Preferences
            </button>
          </div>
        </>
      )}
      <div hidden={mode !== 'manage'}>
        <p>{count} enabled</p>
        <div className="cookie-list">
          {Array.from({ length: 347 }, (_, i) => (
            <label key={i}>
              <input
                type="checkbox"
                onChange={(e) =>
                  setCount((c) => c + (e.target.checked ? 1 : -1))
                }
              />{' '}
              {cookieNames[i % 6]} · {i + 1}
            </label>
          ))}
        </div>
        <div className="controls">
          <button onClick={close}>Save preferences</button>
          <button onClick={() => setMode('summary')}>Back</button>
        </div>
      </div>
      {mode === 'reject' && (
        <div className="controls wrap">
          <button onClick={close}>Confirm damage</button>
          <button onClick={() => setMode('summary')}>Reconsider</button>
        </div>
      )}
      {mode === 'accept' && (
        <div className="controls wrap">
          <button onClick={close}>Add premium cookies</button>
          <button onClick={close}>Regular cookies are enough</button>
        </div>
      )}
    </>
  )
}
export function Newsletter({ close }: { close: () => void }) {
  const [step, setStep] = useState(0)
  const [feedback, setFeedback] = useState('')
  const choices = step === 1
    ? ['An insufficient number of popups', 'I miss the newsletter already']
    : ['Extremely satisfied', 'Very extremely satisfied']
  const next = () => {
    setFeedback('')
    if (step === 3) close()
    else setStep(step + 1)
  }
  return (
    <>
      <button
        className="modal-close icon-button"
        aria-label="Close dialog"
        onClick={next}
      >
        <X size={18} />
      </button>
      <span className="eyebrow">Aesthetica newsletter</span>
      <h2>
        {
          [
            'A little beauty in your inbox.',
            'Why did you close our newsletter popup?',
            'How satisfied were you with our popup experience?',
            'One more opportunity to subscribe.',
          ][step]
        }
      </h2>
      {step % 3 === 0 ? (
        <form
          onSubmit={(e) => {
            e.preventDefault()
            close()
          }}
        >
          <label>
            Fictional email
            <input type="email" placeholder="alex@example.test" required />
          </label>
          <button className="primary">Subscribe (demo)</button>
        </form>
      ) : (
        <Dropdown
          key={step}
          label={step === 1 ? 'Reason' : 'Satisfaction'}
          choices={choices.map((choice) => [choice, choice])}
          value={feedback || choices[0]}
          onChange={setFeedback}
        />
      )}
      <button className="plain" onClick={next}>
        Close {step === 2 ? 'survey' : 'popup'}
      </button>
    </>
  )
}
const questions = [
  'How much is Botox?',
  'Can I book an appointment?',
  'Can I speak to a human?',
  'I need help with the chatbot.',
]
const replies = [
  'Thank you for your question. Have you considered visiting our website?',
  'I completely understand. Unfortunately, I am unable to understand your request.',
  'Our human support team is currently being replaced by AI. Please try again in 2028.',
  'For assistance with the chatbot, please contact our chatbot.',
]
export function Chat() {
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<[string, string][]>([])
  const chatLog = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const log = chatLog.current
    if (log) log.scrollTop = log.scrollHeight
  }, [messages])

  const send = (question: string) => {
    if (!question.trim()) return
    setMessages([
      ...messages,
      [
        question,
        replies[
          questions.findIndex(
            (q) =>
              q.toLowerCase().replace(/[?.]/g, '') ===
              question.trim().toLowerCase().replace(/[?.]/g, ''),
          )
        ] || 'Have you tried closing the website and opening it again?',
      ],
    ])
    setInput('')
  }
  return (
    <div className="card staged chat">
      <p>100% of unresolved customer enquiries successfully automated.</p>
      <div ref={chatLog} className="chat-log" aria-live="polite">
        <p>
          Hello! I’m your advanced AI assistant. How can I complicate your
          experience today?
        </p>
        {messages.map(([q, a], i) => (
          <div key={i}>
            <p className="question">{q}</p>
            <p>{a}</p>
          </div>
        ))}
      </div>
      <div className="controls wrap">
        {questions.map((q) => (
          <button key={q} onClick={() => send(q)}>
            {q}
          </button>
        ))}
      </div>
      <form
        className="controls"
        onSubmit={(e) => {
          e.preventDefault()
          send(input)
        }}
      >
        <input
          aria-label="Your question"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button className="primary">Send</button>
      </form>
    </div>
  )
}
const surveyQuestions = [
  {
    name: 'loading',
    question: 'What did you do with the extra 3% when the site loaded to 103%?',
    answers: [
      'Saved it for my next visit',
      'Put it towards the needle activation fee',
      'Kept it as proof that the page actually loaded',
    ],
  },
  {
    name: 'booking',
    question: 'How would you describe chasing the Book Now button?',
    answers: [
      'The best cardio I’ve had all week',
      'A valuable lesson in rejection',
      'I let it win. It needed the confidence.',
    ],
  },
  {
    name: 'recommendation',
    question: 'Who would you recommend our website to?',
    answers: [
      'A friend with an afternoon to spare',
      'My dentist, who still owns a fax machine',
      'My enemies, with a glowing endorsement',
    ],
  },
  {
    name: 'lunch',
    question: 'How did you handle the website’s lunch break?',
    answers: [
      'I woke up the server admin. Sorry about your sandwich.',
      'I took a lunch break too. It felt rude to browse alone.',
      'I booked the countdown for a follow-up consultation.',
    ],
  },
]

export function Survey({
  onVote,
  samples,
}: {
  onVote: () => void
  samples: number
}) {
  const [voted, setVoted] = useState(false)
  return (
    <div className="card staged satisfaction-survey">
      <h2>How satisfied were you, officially?</h2>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          onVote()
          setVoted(true)
        }}
      >
        {surveyQuestions.map(({ name, question, answers }) => (
          <fieldset key={name}>
            <legend>{question}</legend>
            {answers.map((answer) => (
              <label className="radio" key={answer}>
                <input required type="radio" name={name} value={answer} />
                {answer}
              </label>
            ))}
          </fieldset>
        ))}
        <button className="primary">Submit response</button>
      </form>
      {voted && (
        <div className="result">
          <h2>100% customer satisfaction</h2>
          <progress max="100" value="100" />
          <p>All feedback has been translated into praise.</p>
          <p>
            {samples} demonstration {samples === 1 ? 'response' : 'responses'}{' '}
            recorded.
          </p>
        </div>
      )}
    </div>
  )
}
const requirements = [
  'At least 47 characters.',
  'Three Egyptian hieroglyphs.',
  'One mathematical equation.',
  'At least two uppercase letters.',
  'One lowercase Roman numeral.',
  'No characters previously used on the internet.',
  'Must not resemble any password created by another human being.',
]
const absurd = [
  'At least one silent letter that has never been pronounced.',
  'Password must rhyme with the name of a retired browser.',
  'Include the clinic’s favourite prime number.',
  'One character must have no Unicode representation.',
]
export function Password() {
  const [tries, setTries] = useState(0)
  return (
    <div className="card staged">
      <h2>Create a new password</h2>
      <ul>
        {[
          ...requirements,
          ...Array.from(
            { length: tries },
            (_, i) =>
              absurd[i % absurd.length] + ' (requirement ' + (i + 8) + ')',
          ),
        ].map((text) => (
          <li key={text}>{text}</li>
        ))}
      </ul>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          e.currentTarget.reset()
          setTries(tries + 1)
        }}
      >
        <label>
          Fictional password
          <input required type="password" autoComplete="new-password" />
        </label>
        <p>Strength: 0%</p>
        <progress value="0" max="100" />
        <p>
          <button className="primary">Validate password</button>
        </p>
      </form>
      {tries > 0 && (
        <p className="alert" role="alert">
          Password rejected. Another requirement has been added.
        </p>
      )}
    </div>
  )
}
export function ImageQuality() {
  const [run, setRun] = useState(0)
  return (
    <div className="image-layout">
      <div className="card staged">
        <div className="mini-icon" aria-label="16 by 16 website icon">
          A
        </div>
        <dl className="ledger">
          {[
            ['Resolution', '32,000 × 32,000 pixels'],
            ['File size', '847 MB'],
            ['Compression', 'Disabled'],
            ['Format', 'Uncompressed TIFF'],
            ['Homepage weight', '4.7 GB'],
          ].map(([key, value]) => (
            <div key={key}>
              <dt>{key}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <button className="primary" onClick={() => setRun(run + 1)}>
          Reload image
        </button>
      </div>
      <div
        className="strip-photo"
        key={run}
        aria-label="Image loading in horizontal strips"
      >
        {Array.from({ length: 10 }, (_, i) => (
          <div
            key={i}
            style={{
              backgroundImage: 'url(' + picture('hero') + ')',
              backgroundPosition: 'center ' + (i / 9) * 100 + '%',
              animationDelay: i * 0.34 + 's',
            }}
          />
        ))}
      </div>
    </div>
  )
}
const stages = [
  'Removing unnecessary accessibility features…',
  'Disabling search engine indexing…',
  'Increasing page weight…',
  'Deleting working navigation links…',
  'Removing remaining conversion opportunities…',
  'Finalising digital invisibility…',
  'Deployment successful.',
]
const finaleBursts = [
  { x: 16, y: 28, color: '#ffd47a', delay: 0, size: 1.1 },
  { x: 84, y: 30, color: '#fa7582', delay: 0.32, size: 1 },
  { x: 10, y: 76, color: '#69dca6', delay: 0.72, size: 0.8 },
  { x: 91, y: 70, color: '#fcecd5', delay: 1.08, size: 0.7 },
  { x: 28, y: 19, color: '#fa7582', delay: 1.46, size: 0.65 },
  { x: 73, y: 21, color: '#69dca6', delay: 1.82, size: 0.75 },
  { x: 19, y: 64, color: '#fcecd5', delay: 2.32, size: 0.84 },
  { x: 80, y: 62, color: '#ffd47a', delay: 2.64, size: 1.12 },
  { x: 12, y: 36, color: '#fa7582', delay: 3.2, size: 0.87 },
  { x: 88, y: 32, color: '#69dca6', delay: 3.45, size: 1.02 },
]

function FinaleFireworks() {
  return (
    <div className="finale-fireworks" aria-hidden="true">
      {finaleBursts.map(({ x, y, color, delay, size }) => (
        <div
          key={delay}
          className="firework-burst"
          style={
            {
              left: x + '%',
              top: y + '%',
              color,
              '--burst-delay': delay + 's',
              '--burst-size': size,
            } as CSSProperties
          }
        >
          {Array.from({ length: 24 }, (_, i) => (
            <span
              key={i}
              className="firework-ray"
              style={
                {
                  transform: `rotate(${i * 15 + delay * 11}deg)`,
                  '--ray-length': i % 3 === 0 ? 0.62 : i % 2 === 0 ? 1 : 0.85,
                } as CSSProperties
              }
            />
          ))}
        </div>
      ))}
      {Array.from({ length: 18 }, (_, i) => (
        <span
          key={i}
          className="finale-flake"
          style={{ left: ((i * 17 + 4) % 100) + '%', animationDelay: i * 0.13 + 's' }}
        >
          {i % 3 === 0 ? '❄' : '✦'}
        </span>
      ))}
    </div>
  )
}

export function Finale() {
  const [phase, setPhase] = useState(-1)
  useEffect(() => {
    if (phase < 0 || phase >= 10) return
    const t = setTimeout(() => setPhase(phase + 1), phase < 6 ? 850 : 1100)
    return () => clearTimeout(t)
  }, [phase])
  return (
    <div className="deployment">
      <div className="deploy-top">
        <span>◆ AESTHETICA 404 / RELEASE CONSOLE</span>
        <span>● Production</span>
      </div>
      <div className="deploy-content">
        {phase === 10 && <FinaleFireworks />}
        {phase < 6 ? (
          <>
            <h2>Production deployment</h2>
            <dl className="ledger">
              {[
                ['Project name', 'Aesthetica 404'],
                ['Environment', 'Production'],
                ['Development status', 'Complete'],
                ['Quality assurance', 'Approved'],
                ['Stakeholder approval', 'Received'],
                ['Strategic objectives', 'Ready'],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            {phase < 0 ? (
              <button className="primary" onClick={() => setPhase(0)}>
                Launch Website
              </button>
            ) : (
              <div className="deploy-log" role="status">
                {stages.slice(0, phase + 1).map((text) => (
                  <p key={text}>› {text}</p>
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="success" role="status">
            <Check size={48} />
            <p>{stages[6]}</p>
            <h2>DEPLOYMENT SUCCESSFUL</h2>
            <p>Your website is now officially offline.</p>
            <ul>
              {[
                'Nobody can find it.',
                'Nobody can load it.',
                'Nobody can use it.',
              ]
                .slice(0, phase - 6)
                .map((text) => (
                  <li key={text}>{text}</li>
                ))}
            </ul>
            {phase === 10 && (
              <strong>100% OF STRATEGIC OBJECTIVES ACHIEVED</strong>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
