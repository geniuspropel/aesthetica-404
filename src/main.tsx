import React, { useCallback, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowLeft,
  ArrowRight,
  CircleHelp,
  Clapperboard,
  Clock3,
  Menu,
  X,
} from 'lucide-react'
import '@fontsource-variable/manrope'
import '@fontsource-variable/cormorant-garamond'
import './style.css'
import { features } from './catalog'
import { presenterScripts } from './presenterScripts'
import { perform, rehearsal } from './rehearsal'
import { AI, Doctors, Gallery, Pricing, Reviews, Simulator } from './Clinical'
import { Calendar, Captcha, Chase, Consultation, ExitPrompt } from './Booking'
import {
  Chat,
  Closed,
  Consent,
  Cookies,
  Finale,
  ImageQuality,
  Loading,
  Newsletter,
  Password,
  Speed,
  Survey,
} from './Systems'
import { Dashboard, Keywords, Search, SEO } from './Marketing'
import {
  ErrorPage,
  Footer,
  Header,
  Home,
  Navigation,
  PageFrame,
  TreatmentPage,
  Typography,
  names,
  words,
} from './Layout'

const params = new URLSearchParams(location.search)
const parsedFeature = Number(params.get('feature'))
const deepFeature =
  Number.isInteger(parsedFeature) && parsedFeature >= 1 && parsedFeature <= 36
    ? parsedFeature
    : 0
const initialPage =
  deepFeature === 1
    ? 0
    : deepFeature || Number(params.get('page')) || (location.pathname !== '/' ? 36 : 0)
const panelByURL = params.get('presenter') === 'true'
const initialPresentation = Boolean(deepFeature) || panelByURL
const overlays = [2, 3, 27, 28]
const pathOrder = [
  0, 101, 102, 103, 104, 11, 14, 15, 13, 12, 16, 17, 18, 105, 26, 35,
]
const allFeatures = Array.from({ length: 36 }, (_, i) => i + 1)
const featurePresenters: Partial<Record<number, string>> = {
  1: 'Sergiu',
  2: 'Sergiu',
  4: 'Sergiu',
  5: 'Levie',
  11: 'Levie',
  12: 'Levie',
  13: 'Cindy',
  15: 'Cindy',
  16: 'Nenad',
  17: 'Nenad',
  18: 'Cindy',
  22: 'Nenad',
  24: 'Nenad',
  25: 'Cindy',
  26: 'Cindy',
  27: 'Sergiu',
  28: 'Sergiu',
  29: 'Levie',
  30: 'Levie',
  33: 'Nenad',
}
const defaultDisabledFeatures = allFeatures.filter((id) => !featurePresenters[id])
const presenterGroups = ['Sergiu', 'Levie', 'Nenad', 'Cindy', undefined].map(
  (name) => ({
    title: name ? name + '’s features' : 'Off features',
    ids: allFeatures.filter((id) => featurePresenters[id] === name),
  }),
)

function App() {
  const [page, setPage] = useState(initialPage)
  const [feature, setFeature] = useState(deepFeature || 1)
  const [presentation, setPresentation] = useState(initialPresentation)
  const [presenter, setPresenter] = useState(panelByURL)
  const [panel, setPanel] = useState(panelByURL)
  const [recording, setRecording] = useState(false)
  const [clicks, setClicks] = useState(false)
  const [clickMark, setClickMark] = useState<{
    x: number
    y: number
    key: number
  }>()
  const [notes, setNotes] = useState(false)
  const [query, setQuery] = useState('')
  const [openScript, setOpenScript] = useState<number | null>(null)
  const [disabled, setDisabled] = useState(() =>
    defaultDisabledFeatures.filter((id) => id !== deepFeature),
  )
  const [safe, setSafe] = useState(false)
  const [overlay, setOverlay] = useState(
    (initialPage === 0 && !initialPresentation) || deepFeature === 1
      ? 1
      : overlays.includes(deepFeature)
        ? deepFeature
        : 0,
  )
  const [gate, setGate] = useState(!initialPresentation && !initialPage)
  const [revision, setRevision] = useState(0)
  const [menu, setMenu] = useState(false)
  const [opening, setOpening] = useState(0)
  const [growth, setGrowth] = useState(0)
  const [hint, setHint] = useState('')
  const [lang, setLanguage] = useState('en')
  const [selectedLanguage, setSelectedLanguage] = useState('')
  const [actualMobile, setActualMobile] = useState(
    () => matchMedia('(max-width: 680px)').matches,
  )
  const [device, setDevice] = useState<boolean | null>(null)
  const [errorCount, setErrorCount] = useState(0)
  const [samples, setSamples] = useState(0)
  const [shutdown, setShutdown] = useState(false)
  const [countdown, setCountdown] = useState(false)
  const [seconds, setSeconds] = useState(30)
  const [auto, setAuto] = useState(false)
  const autoProgress = useRef({ feature: 0, index: 0 })
  const [cursor, setCursor] = useState({ x: 90, y: 140 })
  const lastActivity = useRef(Date.now())
  const journeyNewsletter = useRef(false)
  const routeInert = Boolean(overlay || shutdown || menu)
  const enabled = useCallback(
    (id: number) =>
      !safe && !disabled.includes(id) && (!presentation || feature === id),
    [safe, disabled, presentation, feature],
  )
  const changeLanguage = (value: string) => {
    setSelectedLanguage(value)
    setLanguage(enabled(30) ? { en: 'de', de: 'fr' }[value] || value : value)
  }

  const resetLocal = useCallback(() => {
    setOverlay(0)
    setMenu(false)
    setGrowth(0)
    setHint('')
    setShutdown(false)
    setCountdown(false)
    setSeconds(30)
    setErrorCount(0)
    setOpening(0)
    setRevision((r) => r + 1)
  }, [])
  const go = useCallback(
    (target: number, forceOverlay = false) => {
      resetLocal()
      setGate(false)
      setPage(target === 1 && forceOverlay ? 0 : target)
      if (target === 1 && forceOverlay) setOverlay(1)
      else if (overlays.includes(target) && (forceOverlay || enabled(target)))
        setOverlay(target)
      window.scrollTo(0, 0)
    },
    [enabled, resetLocal],
  )
  const jump = useCallback(
    (id: number) => {
      setPresentation(true)
      setFeature(id)
      setSafe(false)
      setDisabled((items) => items.filter((item) => item !== id))
      setLanguage('en')
      setSelectedLanguage('')
      setDevice(null)
      go(id, true)
    },
    [go],
  )
  const recover = useCallback(() => {
    resetLocal()
    setGate(false)
    setSafe(true)
    setAuto(false)
    autoProgress.current = { feature: 0, index: 0 }
    setPanel(false)
    setLanguage('en')
    setSelectedLanguage('')
    setDevice(null)
    setPage(0)
    window.scrollTo(0, 0)
  }, [resetLocal])
  const fullReset = () => {
    resetLocal()
    setSafe(false)
    setAuto(false)
    autoProgress.current = { feature: 0, index: 0 }
    setDisabled(defaultDisabledFeatures)
    setSamples(0)
    setLanguage('en')
    setSelectedLanguage('')
    setDevice(null)
    setFeature(1)
    setPresentation(false)
    setGate(true)
    setOverlay(1)
    setPage(0)
    setPanel(false)
    journeyNewsletter.current = false
    lastActivity.current = Date.now()
    window.scrollTo(0, 0)
  }
  const enterWebsite = useCallback(() => {
    setGate(false)
    setOverlay(0)
    setPage(0)
    lastActivity.current = Date.now()
    if (!presentation && enabled(27)) setOverlay(27)
  }, [enabled, presentation])
  const showOpeningHours = useCallback(() => {
    if (!enabled(4)) {
      enterWebsite()
      return
    }
    setGate(false)
    setOverlay(0)
    setPage(4)
  }, [enabled, enterWebsite])
  const finishEntryLoading = useCallback(() => {
    if (enabled(3)) setOverlay(3)
    else showOpeningHours()
  }, [enabled, showOpeningHours])
  const finishEntryConsent = () => {
    if (enabled(2)) setOverlay(2)
    else finishEntryLoading()
  }
  const loadingDone = useCallback(() => {
    if (gate) finishEntryLoading()
    else setOverlay(0)
  }, [finishEntryLoading, gate])
  const resetDemo = useCallback(() => jump(feature), [jump, feature])
  const togglePanel = useCallback(() => {
    setPresenter(true)
    setPanel((value) => !value)
  }, [])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (
        (e.ctrlKey || e.metaKey) &&
        e.shiftKey &&
        e.key.toLowerCase() === 'p'
      ) {
        e.preventDefault()
        togglePanel()
        return
      }
      if (e.key === 'Escape') {
        e.preventDefault()
        recover()
        return
      }
      if (
        !presenter ||
        (e.target instanceof HTMLElement &&
          e.target.closest('input, textarea, select, [contenteditable]'))
      )
        return
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault()
        jump(((feature + (e.key === 'ArrowRight' ? 0 : 34)) % 36) + 1)
      }
      if (e.key.toLowerCase() === 'r' && !e.ctrlKey && !e.metaKey) {
        e.preventDefault()
        resetDemo()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [presenter, feature, jump, resetDemo, recover, togglePanel])
  useEffect(() => {
    const media = matchMedia('(max-width: 680px)')
    const update = () => setActualMobile(media.matches)
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])
  useEffect(() => {
    const goBack = () => {
      const p = new URLSearchParams(location.search)
      const id = Number(p.get('feature'))
      if (id >= 1 && id <= 36) jump(id)
      else go(Number(p.get('page')) || 0)
    }
    window.addEventListener('popstate', goBack)
    return () => window.removeEventListener('popstate', goBack)
  }, [go, jump])
  useEffect(() => {
    const url = new URL(location.href)
    if (presentation && (page === feature || (page === 0 && overlay === 1))) {
      url.searchParams.set('feature', String(feature))
      url.searchParams.delete('page')
    } else {
      url.searchParams.delete('feature')
      if (page) url.searchParams.set('page', String(page))
      else url.searchParams.delete('page')
    }
    if (url.href !== location.href) history.replaceState(null, '', url)
  }, [page, feature, presentation, overlay])

  useEffect(() => {
    if (
      !enabled(32) ||
      gate ||
      shutdown ||
      page === 4 ||
      page === 106 ||
      (presentation && !countdown)
    )
      return
    const activity = () => {
      if (!countdown) lastActivity.current = Date.now()
    }
    const timer = setInterval(() => {
      const remaining = Math.max(
        0,
        30 - Math.floor((Date.now() - lastActivity.current) / 1000),
      )
      setSeconds(remaining)
      if (!remaining) {
        resetLocal()
        setSamples(0)
        setLanguage('en')
        setSelectedLanguage('')
        setDevice(null)
        setShutdown(true)
      }
    }, 250)
    window.addEventListener('pointermove', activity)
    window.addEventListener('pointerdown', activity)
    window.addEventListener('keydown', activity)
    window.addEventListener('scroll', activity)
    return () => {
      clearInterval(timer)
      window.removeEventListener('pointermove', activity)
      window.removeEventListener('pointerdown', activity)
      window.removeEventListener('keydown', activity)
      window.removeEventListener('scroll', activity)
    }
  }, [enabled, gate, shutdown, page, presentation, countdown, resetLocal])
  const startCountdown = () => {
    lastActivity.current = Date.now()
    setSeconds(30)
    setCountdown(true)
  }

  useEffect(() => {
    if (!clicks) return
    const mark = (e: PointerEvent) =>
      setClickMark({ x: e.clientX, y: e.clientY, key: performance.now() })
    window.addEventListener('pointerdown', mark)
    return () => window.removeEventListener('pointerdown', mark)
  }, [clicks])
  useEffect(() => {
    if (routeInert || panel || ![0, 7, 8].includes(page)) return
    let tries = 0
    let last = 0
    let hintTimer: number | undefined
    const wheel = (e: WheelEvent) => {
      if (
        e.deltaY < 0 ||
        !enabled(7) ||
        e.ctrlKey ||
        performance.now() - last < 180
      )
        return
      last = performance.now()
      tries++
      if (tries > 1 || window.scrollY > 25) {
        window.scrollBy(0, -Math.min(160, tries * 24))
        setHint('You appear to have missed some important content above.')
        clearTimeout(hintTimer)
        hintTimer = window.setTimeout(() => setHint(''), 2000)
      }
    }
    const scroll = () => {
      if (enabled(8))
        setGrowth(
          window.scrollY > 30 ? Math.min(80, 10 + window.scrollY / 10) : 0,
        )
    }
    window.addEventListener('wheel', wheel, { passive: true })
    window.addEventListener('scroll', scroll, { passive: true })
    return () => {
      clearTimeout(hintTimer)
      window.removeEventListener('wheel', wheel)
      window.removeEventListener('scroll', scroll)
    }
  }, [enabled, page, panel, routeInert])

  useEffect(() => {
    if (overlay)
      document
        .querySelector<HTMLElement>('.modal')
        ?.focus({ preventScroll: true })
  }, [overlay, revision])

  const openMenu = () => {
    setMenu(true)
    if (enabled(6)) setOpening((value) => value + 1)
  }
  const closeOverlay = () => {
    if (
      overlay === 27 &&
      !presentation &&
      enabled(28) &&
      !journeyNewsletter.current
    ) {
      journeyNewsletter.current = true
      setOverlay(28)
      return
    }
    setOverlay(0)
  }
  const openBooking = () => go(18)
  const forward = () => {
    const current = pathOrder.indexOf(page)
    go(pathOrder[((current < 0 ? 0 : current) + 2) % pathOrder.length])
    setHint(
      'Backward navigation is incompatible with our forward-thinking philosophy.',
    )
  }
  const changeFeature = (id: number) => {
    setDisabled((items) =>
      items.includes(id) ? items.filter((i) => i !== id) : [...items, id],
    )
    if (id === 7) setHint('')
    if (id === 8) setGrowth(0)
    if (id === 32) {
      setCountdown(false)
      setShutdown(false)
    }
    if (overlay === id) {
      setOverlay(0)
      if (id === 1 || id === 2 || id === 3) setGate(false)
    }
  }

  useEffect(() => {
    if (!auto) return
    if (autoProgress.current.feature !== feature)
      autoProgress.current = { feature, index: 0 }
    const steps = rehearsal[feature]
    let nextTimer: number | undefined
    let actionTimer: number | undefined
    const run = () => {
      const step = steps[autoProgress.current.index]
      if (!step) {
        if (feature < 36) jump(feature + 1)
        else {
          setAuto(false)
          autoProgress.current = { feature: 0, index: 0 }
        }
        return
      }
      const element = step.target
        ? document.querySelector<HTMLElement>(step.target)
        : null
      if (element?.getClientRects().length)
        element.scrollIntoView({ block: 'nearest' })
      const box = element?.getBoundingClientRect()
      const x = box ? box.x + box.width / 2 : 90
      const y = box ? box.y + box.height / 2 : 140
      if (box) setCursor({ x, y })
      actionTimer = window.setTimeout(
        () => {
          perform(step, element, x, y)
          if (box && clicks && (!step.action || step.action === 'click'))
            setClickMark({ x, y, key: performance.now() })
          if (step.action !== 'wait') autoProgress.current.index++
          nextTimer = window.setTimeout(() => {
            if (step.action === 'wait') autoProgress.current.index++
            run()
          }, step.duration ?? 1050)
        },
        box ? 450 : 0,
      )
    }
    nextTimer = window.setTimeout(run, 500)
    return () => {
      clearTimeout(nextTimer)
      clearTimeout(actionTimer)
    }
  }, [auto, feature, jump, clicks])

  const content = () => {
    if (page >= 101 && page <= 104)
      return <TreatmentPage index={page - 101} go={go} />
    switch (page) {
      case 4:
        return <Closed reopen={enterWebsite} />
      case 5:
      case 6:
        return (
          <div className="card staged">
            <p>Browse the clinic’s treatment directory.</p>
            <button className="primary" onClick={openMenu}>
              <Menu size={17} /> Open menu
            </button>
          </div>
        )
      case 9:
        return <Typography />
      case 10:
        return (
          <p>
            Use the device preview control to switch between desktop and mobile.
          </p>
        )
      case 11:
        return <Gallery />
      case 12:
        return <AI />
      case 13:
        return <Pricing />
      case 14:
        return <Doctors />
      case 15:
        return <Reviews />
      case 16:
        return <Simulator />
      case 17:
        return enabled(17) ? (
          <Chase onBook={openBooking} />
        ) : (
          <button className="primary" onClick={openBooking}>
            Book Now
          </button>
        )
      case 18:
        return (
          <Consultation
            presenter={presenter || presentation}
            actions={
              <>
                {[19, 20, 21]
                  .filter((id) => enabled(id))
                  .map((id) => (
                    <button key={id} type="button" onClick={() => go(id)}>
                      {names[id]}
                    </button>
                  ))}
              </>
            }
          />
        )
      case 19:
        return <Calendar />
      case 20:
        return <Captcha />
      case 21:
        return <Calendar booking />
      case 22:
        return <p>Select “Exit website” in the top-right corner to try it.</p>
      case 23:
        return <SEO />
      case 24:
        return <Keywords />
      case 25:
        return <Search />
      case 26:
        return <Dashboard samples={samples} />
      case 29:
        return <Chat />
      case 30:
        return (
          <div className="card staged">
            <label>
              Language
              <select
                aria-label="Demonstration language"
                value={selectedLanguage}
                onChange={(e) => changeLanguage(e.target.value)}
              >
                <option value="" disabled>
                  Choose a language
                </option>
                {[
                  'English',
                  'French',
                  'German',
                  'Spanish',
                  'Latin',
                  'Ancient Egyptian',
                  'Klingon',
                  'Surprise me',
                ].map((name, i) => (
                  <option
                    key={name}
                    value={['en', 'fr', 'de', 'es', 'la', 'eg', 'tl', 'mix'][i]}
                  >
                    {name}
                  </option>
                ))}
              </select>
            </label>
            <h2>{words(lang)[8]}</h2>
            <p>{words(lang)[10]}</p>
            <button className="primary" onClick={() => go(0)}>
              {words(lang)[9]}
            </button>
          </div>
        )
      case 31:
        return (
          <Survey onVote={() => setSamples((n) => n + 1)} samples={samples} />
        )
      case 32:
        return (
          <div className="card staged">
            <Clock3 />
            <h2>{seconds} seconds</h2>
            <p>Energy conservation activates after 30 seconds of inactivity.</p>
            <button className="primary" onClick={startCountdown}>
              Start shutdown countdown
            </button>
          </div>
        )
      case 33:
        return <Password />
      case 34:
        return <ImageQuality />
      case 35:
        return (
          <div className="card staged">
            <p>Return to the previous page.</p>
            <button className="primary site-back" onClick={forward}>
              <ArrowLeft size={17} /> Back
            </button>
          </div>
        )
      case 105:
        return (
          <div className="card staged">
            <h2>London consultation enquiries</h2>
            <p>For new patient enquiries, please use the consultation form.</p>
            <div className="controls">
              <button className="primary" onClick={() => go(17)}>
                Book consultation
              </button>
              <button onClick={() => go(29)}>Ask Aesthetica AI</button>
            </div>
          </div>
        )
      case 106:
        return <Finale />
      default:
        return (
          <button className="primary" onClick={() => setOverlay(page)}>
            Open demonstration
          </button>
        )
    }
  }
  const mobile = device ?? actualMobile
  const showDevice = enabled(10) && [0, 10].includes(page) && !gate
  const home = [0, 7, 8].includes(page) || gate
  const inactive = page >= 1 && page <= 36 && !enabled(page) && page !== 17
  const visiblePage =
    page === 1 || (!names[page] && (page < 0 || page > 36)) || !Number.isInteger(page)
      ? 36
      : page
  return (
    <>
      <div inert={routeInert} className={mobile ? 'device-mobile' : ''}>
        <Header
          lang={lang}
          go={go}
          menu={openMenu}
          growth={growth}
          onExit={enabled(22) ? () => setOverlay(22) : undefined}
        />
        {showDevice && (
          <div className="device-band">
            <span>
              {mobile
                ? 'For the optimal mobile experience, please visit our website using a desktop computer.'
                : 'For the optimal browsing experience, please visit our website using a mobile device.'}
            </span>
            {(presentation || presenter || page === 10) && (
              <button onClick={() => setDevice(!mobile)}>
                Preview {mobile ? 'desktop' : 'mobile'}
              </button>
            )}
          </div>
        )}
        <main key={revision}>
          {hint && (
            <div className="toast" role="status">
              {hint}
            </div>
          )}
          {home ? (
            <Home go={go} lang={lang} />
          ) : visiblePage === 36 ? (
            <ErrorPage
              again={errorCount}
              onReturn={() =>
                enabled(36) ? setErrorCount(errorCount + 1) : go(0)
              }
            />
          ) : (
            <PageFrame
              page={page}
              home={() => go(0)}
              showHeading={page !== 4 || inactive}
            >
              {inactive ? (
                <div className="card staged">
                  <p>Demonstration deactivated.</p>
                  <button className="primary" onClick={() => go(0)}>
                    Explore the clinic
                  </button>
                </div>
              ) : (
                content()
              )}
            </PageFrame>
          )}
        </main>
        {!home && enabled(35) && page !== 35 && page !== 106 && (
          <div className="back-row">
            <button className="site-back" onClick={forward}>
              <ArrowLeft size={16} /> Back
            </button>
          </div>
        )}
        <Footer go={go} lang={selectedLanguage} setLang={changeLanguage} />
        {!gate && !presentation && enabled(29) && page !== 29 && (
          <button
            className="chat-float"
            aria-label="Open Aesthetica AI"
            onClick={() => go(29)}
          >
            <CircleHelp size={23} />
          </button>
        )}
      </div>
      {menu && (
        <Navigation
          mega={enabled(5) || enabled(6)}
          opening={opening}
          go={go}
          close={() => setMenu(false)}
        />
      )}
      {overlay > 0 && (
        <div className="overlay">
          <section
            key={revision + '-' + overlay}
            role="dialog"
            tabIndex={-1}
            aria-modal="true"
            aria-label={features[overlay - 1]?.[0]}
            className={'modal ' + (overlay === 1 ? 'entry-dialog' : '')}
          >
            {(overlay === 1 || (!gate && overlay !== 28)) && (
              <button
                className="modal-close icon-button"
                aria-label="Close dialog"
                onClick={gate ? finishEntryConsent : closeOverlay}
              >
                <X size={18} />
              </button>
            )}
            {overlay === 1 && (
              <Consent done={gate ? finishEntryConsent : closeOverlay} />
            )}
            {overlay === 2 && <Loading done={loadingDone} />}
            {overlay === 3 && (
              <Speed done={gate ? showOpeningHours : closeOverlay} />
            )}
            {overlay === 22 && <ExitPrompt close={closeOverlay} />}
            {overlay === 27 && <Cookies close={closeOverlay} />}
            {overlay === 28 && <Newsletter close={closeOverlay} />}
          </section>
        </div>
      )}
      {shutdown && (
        <div className="shutdown">
          <div>
            <Clock3 size={45} />
            <h1>Website shutting down to conserve energy.</h1>
            <button className="primary" onClick={fullReset}>
              Restart Website
            </button>
          </div>
        </div>
      )}
      {presenter && !recording && !panel && (
        <button className="presenter-tab" onClick={togglePanel}>
          <Clapperboard size={15} /> Presenter
        </button>
      )}
      {panel && !recording && (
        <aside className="presenter" aria-label="Presenter controls">
          <div className="presenter-head">
            <div>
              <span className="eyebrow">Aesthetica 404</span>
              <h2>Presenter controls</h2>
            </div>
            <button
              className="icon-button"
              aria-label="Close presenter controls"
              onClick={() => setPanel(false)}
            >
              <X size={20} />
            </button>
          </div>
          <div className="controls wrap">
            <button
              aria-pressed={presentation}
              onClick={() => {
                setPresentation(true)
                jump(feature)
              }}
            >
              Presentation Mode
            </button>
            <button
              aria-pressed={!presentation}
              onClick={() => {
                setPresentation(false)
                setSafe(false)
                lastActivity.current = Date.now()
              }}
            >
              Visitor Mode
            </button>
          </div>
          <div className="controls wrap">
            <button
              onClick={() => {
                setDisabled([])
                setSafe(false)
                setPresentation(false)
                lastActivity.current = Date.now()
              }}
            >
              Enable all features
            </button>
            <button
              onClick={() => {
                setDisabled(allFeatures)
                setGate(false)
                resetLocal()
              }}
            >
              Disable all features
            </button>
            <button className="recovery" onClick={recover}>
              Emergency recovery
            </button>
          </div>
          <div className="controls wrap">
            <button onClick={resetDemo}>Reset current demonstration</button>
            <button onClick={fullReset}>Reset entire website</button>
            <button
              onClick={() => {
                if (gate) finishEntryConsent()
                else setOverlay(2)
              }}
            >
              Skip entry confirmations
            </button>
            <button onClick={gate ? finishEntryLoading : enterWebsite}>Skip loading screen</button>
            <button
              onClick={() => {
                jump(26)
                setPanel(false)
              }}
            >
              Open performance dashboard
            </button>
            <button
              onClick={() => {
                go(106)
                setPanel(false)
              }}
            >
              Trigger grand finale
            </button>
            <button
              onClick={() => {
                jump(32)
                startCountdown()
                setPanel(false)
              }}
            >
              Trigger shutdown countdown
            </button>
            <button
              onClick={() => {
                setLanguage('en')
                setSelectedLanguage('')
              }}
            >
              Reset language
            </button>
          </div>
          <div className="controls wrap">
            <button aria-pressed={notes} onClick={() => setNotes(!notes)}>
              Presenter notes
            </button>
            <button aria-pressed={clicks} onClick={() => setClicks(!clicks)}>
              Click indicators
            </button>
            <button
              onClick={() => {
                setRecording(true)
                setPanel(false)
              }}
            >
              Recording mode
            </button>
            <button
              aria-pressed={auto}
              onClick={() => {
                if (auto) {
                  setAuto(false)
                  return
                }
                if (autoProgress.current.feature !== feature) jump(feature)
                setAuto(true)
                setPanel(false)
              }}
            >
              {auto ? 'Pause autoplay' : 'Start / resume autoplay'}
            </button>
          </div>
          {notes && (
            <div className="presenter-notes">
              <strong>
                {feature}. {features[feature - 1][0]}
              </strong>
              <p>{features[feature - 1][1]}</p>
              <p>{features[feature - 1][2]}</p>
              <p>{features[feature - 1][3]}</p>
              <p>Next · {features[feature % 36][0]}</p>
              <a href={'?feature=' + feature}>Direct rehearsal link</a>
            </div>
          )}
          <input
            className="feature-search"
            aria-label="Feature search"
            placeholder="Find a feature…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {presenterGroups.map(({ title, ids }) => {
            const matches = ids
              .map((id) => ({ id, name: features[id - 1][0] }))
              .filter(({ id, name }) =>
                (id + ' ' + name).toLowerCase().includes(query.toLowerCase()),
              )
            if (!matches.length) return null
            return (
              <section className="feature-group" key={title}>
                <h3>{title}</h3>
                <ol className="feature-list">
                  {matches.map(({ name, id }) => (
                    <li key={id} className={id === feature ? 'current' : ''}>
                      <div className="feature-row">
                        <button
                          onClick={() => {
                            jump(id)
                            setPanel(false)
                          }}
                        >
                          <span>{String(id).padStart(2, '0')}</span>
                          {name}
                          <ArrowRight size={13} />
                        </button>
                        <span className="feature-presenter">
                          {featurePresenters[id] ?? '—'}
                        </span>
                        <button
                          className="feature-toggle"
                          aria-label={
                            (disabled.includes(id) ? 'Activate ' : 'Deactivate ') +
                            name
                          }
                          aria-pressed={!disabled.includes(id)}
                          onClick={() => changeFeature(id)}
                        >
                          {disabled.includes(id) ? 'Off' : 'On'}
                        </button>
                        <button
                          className="feature-script-toggle"
                          type="button"
                          aria-expanded={openScript === id}
                          aria-controls={'feature-script-' + id}
                          onClick={() => setOpenScript(openScript === id ? null : id)}
                        >
                          {openScript === id ? 'Close script' : 'Open script'}
                        </button>
                      </div>
                      <div
                        className="feature-script"
                        id={'feature-script-' + id}
                        hidden={openScript !== id}
                      >
                        {presenterScripts[id].map((line) => (
                          <p key={line}>
                            {line.startsWith('[') ? <em>{line}</em> : line}
                          </p>
                        ))}
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            )
          })}
        </aside>
      )}
      {recording && panel && (
        <button className="recording-stop" onClick={() => setRecording(false)}>
          Exit recording mode
        </button>
      )}
      {auto && (
        <div
          className="auto-cursor"
          style={{ left: cursor.x, top: cursor.y }}
          aria-hidden="true"
        >
          ➤
        </div>
      )}
      {clicks && clickMark && (
        <span
          key={clickMark.key}
          aria-hidden="true"
          className="click-mark"
          style={{ left: clickMark.x, top: clickMark.y }}
        />
      )}
    </>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
