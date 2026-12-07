import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'

export function Chase({ onBook }: { onBook: () => void }) {
  const [attempts, setAttempts] = useState(0)
  const last = useRef(0)
  const positions = [
    [45, 48],
    [72, 22],
    [12, 70],
    [59, 72],
    [16, 26],
    [46, 49],
  ]
  const [x, y] = positions[attempts]
  return (
    <div className="chase-wrap">
      <p>
        Booking attempts: {attempts}{' '}
        {attempts >= 3 && '· Your determination score is improving.'}
      </p>
      <div
        className="chase"
        onPointerMove={(event) => {
          if (attempts >= 5 || Date.now() - last.current < 330) return
          const target = event.currentTarget
            .querySelector('button')!
            .getBoundingClientRect()
          if (
            event.clientX > target.left - 30 &&
            event.clientX < target.right + 30 &&
            event.clientY > target.top - 30 &&
            event.clientY < target.bottom + 30
          ) {
            last.current = Date.now()
            setAttempts(attempts + 1)
          }
        }}
      >
        <button
          className="primary"
          style={{ left: x + '%', top: y + '%' }}
          onClick={() => (attempts < 5 ? setAttempts(attempts + 1) : onBook())}
        >
          Book Now <ArrowRight size={16} />
        </button>
      </div>
    </div>
  )
}

const fields = [
  'Full name',
  'Previous names',
  'Demo email address',
  'Demo phone number',
  'Preferred treatment',
  'Favourite colour',
  'Favourite childhood cartoon',
  'Name of first pet',
  'Estimated number of facial pores',
  'Number of mirrors owned',
  'Five-year personal development plan',
  'Reason you believe you deserve a consultation',
  'Preferred emotional state after treatment',
  'Last time you cleared your browser cache',
  'Please describe your relationship with your forehead',
  'Preferred waiting room playlist',
  'Preferred mirror angle',
  'Opinions on overhead lighting',
  'Preferred chair firmness',
  'Ideal compliment',
  'Estimated daily eyebrow movements',
  'Relationship to moisturiser',
  'Favourite facial expression',
  'Least favourite facial expression',
  'Number of unread emails',
  'Preferred applause volume',
  'Preferred robe texture',
  'View on decorative cushions',
  'Preferred fountain temperature',
  'Number of skincare steps',
  'Most dramatic skincare step',
  'Preferred name for your pores',
  'Favourite cloud shape',
  'Preferred tea strength',
  'Favourite biscuit',
  'Biscuit crumb tolerance',
  'Preferred consultation soundtrack',
  'Ideal number of follow-up emails',
  'Preferred font for your invoice',
  'Previous experience with forms',
  'Preferred loading percentage',
  'Daily mirror minutes',
  'Preferred ring light brightness',
  'Favourite shade of beige',
  'Estimated weekend optimism',
  'Preferred treatment room scent',
  'Opinions on hold music',
  'Preferred hold music tempo',
  'Preferred window direction',
  'Preferred mirror frame material',
  'Preferred face towel texture',
  'Number of unused gift cards',
  'Preferred clipboard weight',
  'Preferred pen ink shade',
  'History of abandoned carts',
  'Favourite browser tab',
  'Least favourite browser tab',
  'Preferred calendar layout',
  'Preferred cursor speed',
  'Ideal number of security prompts',
  'Preferred cookie texture',
  'Preferred cookie notification position',
  'Preferred clinic Christmas ornament',
  'Favourite festive jingle',
  'Preferred ambient humidity',
  'Emotional response to the colour gold',
  'Preferred appointment reminder tone',
  'Number of pens currently owned',
  'Expected personal growth from booking',
  'Preferred font for your diagnosis',
  'Preferred waiting room plant',
  'Preferred consultation chair rotation',
  'Dream forehead dimensions',
  'Preferred level of facial mystery',
  'Opinions on velvet ropes',
  'Preferred distance from the reception desk',
  'Preferred degree of digital invisibility',
  'Tolerance for progress bars',
  'Preferred number of invoice pages',
  'Preferred server response temperature',
  'Desired post-consultation adjective',
  'Preferred survey completion ceremony',
  'Preferred punctuation in your confirmation',
  'Preferred paperclip finish',
]

export function Consultation({
  presenter,
  actions,
}: {
  presenter: boolean
  actions?: React.ReactNode
}) {
  const form = useRef<HTMLFormElement>(null)
  const [error, setError] = useState(false)
  return (
    <form
      ref={form}
      className="card form"
      onSubmit={(e) => {
        e.preventDefault()
        form.current?.reset()
        setError(true)
        form.current?.scrollIntoView({ block: 'start' })
      }}
    >
      <div className="form-intro">
        <p>
          All 84 fields are required. Use fictional demonstration values only.
        </p>
        {presenter && (
          <button
            type="button"
            onClick={() => {
              form.current
                ?.querySelectorAll('input')
                .forEach(
                  (input, i) =>
                    (input.value =
                      i === 0 ? 'Alex Example' : 'Demo response ' + (i + 1)),
                )
              setError(false)
            }}
          >
            Auto-fill Demo Data
          </button>
        )}
      </div>
      {actions && <div className="controls wrap">{actions}</div>}
      {error && (
        <p className="alert" role="alert">
          Validation failed. Preferred paperclip finish must match your selected
          mirror angle. All fields have been cleared.
        </p>
      )}
      <div className="field-grid">
        {fields.map((field, i) => (
          <label key={field}>
            <span>
              {String(i + 1).padStart(2, '0')} · {field}
            </span>
            <input required autoComplete="off" placeholder="Demo value" />
          </label>
        ))}
      </div>
      <div className="controls wrap">
        <button className="primary">Submit consultation request</button>
      </div>
    </form>
  )
}

export function Calendar({ booking = false }: { booking?: boolean }) {
  const [month, setMonth] = useState(
    booking ? new Date(2047, 11, 1) : new Date(2026, 11, 1),
  )
  const [pushed, setPushed] = useState(false)
  const [selected, setSelected] = useState('')
  const shift = (step: number) =>
    setMonth(new Date(month.getFullYear(), month.getMonth() + step, 1))
  const offset = (month.getDay() + 6) % 7
  const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
  const available =
    !booking ||
    month.getTime() >=
      new Date(pushed ? 2048 : 2047, pushed ? 0 : 11, 1).getTime()
  return (
    <div className="card calendar">
      <p>
        {booking
          ? 'Select your preferred appointment.'
          : 'Selecting your exact date of birth helps us understand your age more accurately.'}
      </p>
      <div className="calendar-head">
        <button aria-label="Previous month" onClick={() => shift(-1)}>
          <ArrowLeft size={17} />
        </button>
        <h2>
          {month.toLocaleDateString('en-GB', {
            month: 'long',
            year: 'numeric',
          })}
        </h2>
        <button aria-label="Next month" onClick={() => shift(1)}>
          <ArrowRight size={17} />
        </button>
      </div>
      <div className="calendar-grid">
        {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((day) => (
          <strong key={day}>{day}</strong>
        ))}
        {Array.from({ length: offset }, (_, i) => (
          <span key={'empty' + i} />
        ))}
        {Array.from({ length: days }, (_, i) => (
          <button
            key={i}
            disabled={!available}
            onClick={() => {
              if (booking) {
                setSelected(
                  'This appointment was just booked by another patient.',
                )
                setPushed(true)
                setMonth(new Date(2048, 0, 1))
                return
              }
              setSelected(
                new Date(
                  month.getFullYear(),
                  month.getMonth(),
                  i + 1,
                ).toLocaleDateString('en-GB', { dateStyle: 'long' }),
              )
            }}
          >
            {i + 1}
          </button>
        ))}
      </div>
      {selected && (
        <p className="alert" aria-live="polite">
          {selected}
        </p>
      )}
    </div>
  )
}

const objects = [
  ['🥔', 'Potato'],
  ['🫖', 'Teapot'],
  ['🗿', 'Stone statue nose'],
  ['🍌', 'Banana'],
  ['🚪', 'Door handle'],
  ['🦆', 'Rubber duck'],
  ['🥕', 'Carrot'],
  ['', 'Vacuum cleaner'],
  ['🥐', 'Croissant'],
]
const challenges = [
  'a successful rhinoplasty',
  'an emotionally available vacuum cleaner',
  'a teapot with excellent bone structure',
  'a potato with a five-year development plan',
]
export function Captcha() {
  const [round, setRound] = useState(0)
  const [wrong, setWrong] = useState(false)
  return (
    <div className="card captcha">
      <h2>Select all images containing {challenges[round % 4]}.</h2>
      <div className="captcha-grid">
        {objects.map((_, i) => {
          const [emoji, name] = objects[(i + round * 2) % objects.length]
          return (
            <button
              key={name}
              disabled={wrong}
              aria-label={name}
              onClick={() => setWrong(true)}
            >
              {name === 'Vacuum cleaner' ? (
                <svg
                  viewBox="0 0 70 65"
                  width="53"
                  height="53"
                  aria-hidden="true"
                >
                  <path
                    d="M19 41Q13 13 34 15H45V51"
                    fill="none"
                    stroke="#53545c"
                    strokeWidth="5"
                  />
                  <rect
                    x="8"
                    y="36"
                    width="30"
                    height="18"
                    rx="9"
                    fill="#ad6b61"
                  />
                  <circle cx="16" cy="53" r="5" fill="#333" />
                  <path d="M46 51H64" stroke="#333" strokeWidth="7" />
                </svg>
              ) : name === 'Door handle' ? (
                <svg
                  viewBox="0 0 70 65"
                  width="53"
                  height="53"
                  aria-hidden="true"
                >
                  <rect
                    x="20"
                    y="8"
                    width="19"
                    height="51"
                    rx="5"
                    fill="#bba16b"
                  />
                  <path
                    d="M29 31H58"
                    stroke="#80613a"
                    strokeWidth="8"
                    strokeLinecap="round"
                  />
                </svg>
              ) : (
                emoji
              )}
            </button>
          )
        })}
      </div>
      {wrong && (
        <div className="alert">
          <p>Incorrect. Please prove you are human again.</p>
          <button
            onClick={() => {
              setWrong(false)
              setRound(round + 1)
            }}
          >
            Try another challenge
          </button>
        </div>
      )}
    </div>
  )
}

export function ExitPrompt({ close }: { close: () => void }) {
  const [left, setLeft] = useState(false)
  return (
    <>
      <h2>
        {left
          ? 'Your lack of commitment has been noted.'
          : 'Are you sure you want to leave with your current face?'}
      </h2>
      <div className="controls wrap">
        {left ? (
          <button className="primary" onClick={close}>
            Dismiss
          </button>
        ) : (
          <>
            <button className="primary" onClick={close}>
              No, I want to look amazing.
            </button>
            <button onClick={() => setLeft(true)}>
              Yes, I have given up on myself.
            </button>
          </>
        )}
      </div>
    </>
  )
}
