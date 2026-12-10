import { useState } from 'react'
import { ArrowUpRight, Search as SearchIcon } from 'lucide-react'

const seo = [
  ['Indexing', 'Disabled'],
  ['Search engine access', 'Blocked'],
  ['Page title', 'Untitled Document'],
  ['Meta description', 'Empty'],
  ['Sitemap', 'Not found'],
  ['Canonical URL', 'https://lumiere-aesthetics.example'],
]
export function SEO() {
  const [searched, setSearched] = useState(false)
  return (
    <div className="card staged">
      <dl className="ledger">
        {seo.map(([key, value]) => (
          <div key={key}>
            <dt>{key}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <h3>robots.txt preview</h3>
      <pre>{'User-agent: *\nDisallow: /'}</pre>
      <h3>Meta robots preview</h3>
      <pre>{'<meta name="robots" content="noindex">'}</pre>
      <button className="primary" onClick={() => setSearched(true)}>
        Simulate Google search
      </button>
      {searched && (
        <div className="result">
          <SearchIcon size={17} /> Aesthetica 404 <p>No results found.</p>
        </div>
      )}
    </div>
  )
}
const headline =
  'Best Botox London Botox Clinic London Cheap Botox London Best Botox Near Me London Botox Botox Botox.'
export function Keywords() {
  const [checked, setChecked] = useState(false)
  return (
    <div className="card staged">
      <h2>{headline}</h2>
      <p>
        {headline} London Botox Clinic London Botox. London Cheap Botox Clinic
        Best Botox London.
      </p>
      <p>
        Botox London Botox London Botox Clinic Botox Best Botox London Near Me
        Botox.
      </p>
      <button className="primary" onClick={() => setChecked(!checked)}>
        Analyse keyword density
      </button>
      {checked && (
        <div className="result">
          <strong>99.8% keyword density</strong>
          <progress max={100} value={99.8} />
        </div>
      )}
    </div>
  )
}
export function Search() {
  const [input, setInput] = useState('')
  const [search, setSearch] = useState('')
  const [offset, setOffset] = useState(0)
  const result = (text: string) => {
    const query = text.trim().toLowerCase()
    setInput(text)
    setOffset(0)
    setSearch(query)
  }
  const irrelevant = [
    'Annual boiler maintenance policy',
    'A brief history of decorative pillows',
    'Gift wrapping terms and conditions',
    'Meet the office ficus',
    'Complimentary bread basket enquiries',
  ]
  return (
    <div className="card staged">
      <form
        className="controls"
        onSubmit={(e) => {
          e.preventDefault()
          result(input)
        }}
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          aria-label="Search the clinic"
        />
        <button className="primary">Search</button>
      </form>
      <div className="controls wrap">
        {['Botox', 'Contact', 'Pricing', 'Doctors', 'Aesthetica 404'].map(
          (term) => (
            <button key={term} onClick={() => result(term)}>
              {term}
            </button>
          ),
        )}
      </div>
      {search && (
        <div className="result" aria-live="polite">
          {search === 'botox' ? (
            <>
              <h2>4,827 results</h2>
              <ol start={offset + 1}>
                {Array.from({ length: Math.min(5, 4827 - offset) }, (_, i) => (
                  <li key={i}>
                    <details>
                      <summary>
                        {irrelevant[(offset + i) % 5]} ·{' '}
                        {(offset + i + 1).toLocaleString('en-GB')}
                      </summary>
                      This resource is unrelated to Botox.
                    </details>
                  </li>
                ))}
              </ol>
              <div className="controls">
                <button
                  disabled={!offset}
                  onClick={() => setOffset(offset - 5)}
                >
                  Previous results
                </button>
                <button
                  disabled={offset + 5 >= 4827}
                  onClick={() => setOffset(offset + 5)}
                >
                  Next results
                </button>
              </div>
            </>
          ) : search === 'contact' ? (
            <>
              <h2>Contact us by fax</h2>
              <p>Our fax number is available upon request by fax.</p>
            </>
          ) : search === 'pricing' ? (
            <>
              <h2>Privacy policy</h2>
              <p>
                Your budget is private. We respect that by keeping our prices
                private too.
              </p>
            </>
          ) : search === 'doctors' ? (
            <>
              <h2>Cookie policy</h2>
              <p>
                All our cookies are supervised by a board-certified browser.
              </p>
            </>
          ) : search === 'aesthetica 404' ? (
            <>
              <h2>Did you mean Lumière Aesthetics?</h2>
              <p>Recommended fictional competing clinic.</p>
            </>
          ) : (
            <h2>No relevant results</h2>
          )}
        </div>
      )}
    </div>
  )
}
const kpis = [
  ['Average page load time', '84.7 seconds'],
  ['Year-on-year load time increase', '+340%'],
  ['Bounce rate', '99.8%'],
  ['Organic visitors', '0'],
  ['Privacy achieved', '100%'],
  ['Successful conversions', '0'],
  ['Booking attempts', '18,462'],
  ['Cost per acquisition', 'Infinity'],
  ['Customer frustration', '100%'],
  ['Website accessibility', '2%'],
  ['Average clicks required to book', '147'],
  ['Homepage weight', '4.7 GB'],
]
const months = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const charts = [
  {
    title: 'Visitor Frustration Index',
    labels: months,
    values: [12, 29, 47, 68, 89, 100],
    unit: '%',
    max: 100,
  },
  {
    title: 'Organic Traffic',
    labels: ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Dec'],
    values: [12000, 8000, 3000, 500, 12, 0],
    unit: '',
    max: 12000,
  },
  {
    title: 'Conversion Funnel',
    labels: [
      'Website visitors',
      'Accepted entry confirmations',
      'Completed loading',
      'Found navigation',
      'Clicked Book Now',
      'Completed booking',
    ],
    values: [10000, 1200, 240, 19, 2, 0],
    unit: '',
    max: 10000,
    bars: true,
  },
  {
    title: 'Average Page Loading Time',
    labels: months,
    values: [19.2, 27.8, 43.1, 54.9, 71.6, 84.7],
    unit: 's',
    max: 100,
  },
  {
    title: 'Conversion Rate',
    labels: months,
    values: [4.4, 3.1, 2.2, 1.2, 0.2, 0],
    unit: '%',
    max: 5,
  },
  {
    title: 'Clicks to Contact Information',
    labels: months,
    values: [8, 15, 29, 57, 83, 147],
    unit: '',
    max: 150,
  },
  {
    title: 'Improvements vs Visitor Abandonment',
    labels: [
      '1 change',
      '2 changes',
      '3 changes',
      '4 changes',
      '5 changes',
      '6 changes',
    ],
    values: [20, 41, 64, 76, 94, 99.8],
    unit: '%',
    max: 100,
  },
  {
    title: 'Customer Satisfaction',
    labels: months,
    values: [100, 100, 100, 100, 100, 100],
    unit: '%',
    max: 100,
  },
]
export function Dashboard({ samples }: { samples: number }) {
  const [period, setPeriod] = useState('all')
  const [category, setCategory] = useState('all')
  return (
    <div className="dashboard">
      <div className="dashboard-tools">
        <div>
          <span className="eyebrow">Fictional demonstration data</span>
          <h2>Strategic performance overview</h2>
          <p className="positive">
            ● Congratulations. All strategic performance objectives exceeded.
          </p>
        </div>
        <label>
          Period
          <select value={period} onChange={(e) => setPeriod(e.target.value)}>
            <option value="all">Full reporting period</option>
            <option value="latest">Latest three points</option>
            <option value="early">First three points</option>
          </select>
        </label>
        <label>
          Metrics
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="all">All metrics</option>
            <option value="traffic">Traffic & conversion</option>
            <option value="experience">Site experience</option>
          </select>
        </label>
      </div>
      <div className="kpis">
        {kpis.map(([name, value]) => (
          <div key={name} className="card">
            <p>{name}</p>
            <strong>{value}</strong>
            <span className="positive">
              <ArrowUpRight size={13} /> Target exceeded
            </span>
          </div>
        ))}
      </div>
      <div className="charts">
        {charts
          .filter(
            (_, i) =>
              category === 'all' ||
              (category === 'traffic' ? [1, 2, 4, 6] : [0, 3, 5, 7]).includes(
                i,
              ),
          )
          .map((chart) => (
            <Chart
              key={chart.title}
              chart={chart}
              period={period}
              samples={samples}
            />
          ))}
      </div>
    </div>
  )
}
function Chart({
  chart,
  period,
  samples,
}: {
  chart: (typeof charts)[number]
  period: string
  samples: number
}) {
  const [active, setActive] = useState(-1)
  const points = chart.labels
    .map((label, i) => ({ label, value: chart.values[i] }))
    .slice(period === 'latest' ? 3 : 0, period === 'early' ? 3 : 6)
  const coords = points.map(({ value }, i) => [
    35 + (i * 355) / (points.length - 1),
    120 - (value / chart.max) * 92,
  ])
  const format = (value: number) => value.toLocaleString('en-GB') + chart.unit
  return (
    <article className="card chart">
      <h3>{chart.title}</h3>
      {chart.bars ? (
        <div className="funnel">
          {points.map(({ label, value }) => (
            <button
              key={label}
              onClick={() =>
                setActive(points.findIndex((point) => point.label === label))
              }
            >
              <span>{label}</span>
              <strong>{format(value)}</strong>
              <i style={{ width: (value / chart.max) * 100 + '%' }} />
            </button>
          ))}
        </div>
      ) : (
        <svg viewBox="0 0 430 153" role="group" aria-label={chart.title}>
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i}>
              <line x1="34" x2="392" y1={28 + i * 23} y2={28 + i * 23} />
              <text x="0" y={31 + i * 23}>
                {((chart.max * (4 - i)) / 4).toLocaleString('en-GB')}
              </text>
            </g>
          ))}
          <polyline
            points={coords.map((point) => point.join(',')).join(' ')}
            fill="none"
            strokeWidth="3"
          />
          {coords.map(([x, y], i) => (
            <g key={points[i].label}>
              <text textAnchor="middle" x={x} y="143">
                {points[i].label}
              </text>
              <circle
                cx={x}
                cy={y}
                r={active === i ? 7 : 5}
                tabIndex={0}
                role="button"
                aria-label={points[i].label + ': ' + format(points[i].value)}
                onFocus={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                onClick={() => setActive(i)}
              />
            </g>
          ))}
        </svg>
      )}
      <p role="status">
        {points[active]
          ? points[active].label + ' · ' + format(points[active].value)
          : chart.title === 'Customer Satisfaction'
            ? '100% · Negative responses unavailable · ' +
              samples +
              ' live demo responses'
            : 'Select a data point to inspect it.'}
      </p>
    </article>
  )
}
