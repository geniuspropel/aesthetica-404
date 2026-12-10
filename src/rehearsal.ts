export type RehearsalStep = {
  target?: string
  action?: 'click' | 'select' | 'type' | 'slide' | 'hover' | 'scroll' | 'wait'
  value?: string
  duration?: number
}
const click = (target: string): RehearsalStep => ({ target })
const wait = (duration: number): RehearsalStep => ({ action: 'wait', duration })
const scroll: RehearsalStep = { action: 'scroll' }
const openMenu = click('[aria-label="Open menu"]')
const closeMenu = click('[aria-label="Close menu"]')
const primary = click('main .primary')
const next = click('[aria-label="Next review"]')
const close = click('.modal [aria-label="Close dialog"]')

export const rehearsal: Record<number, RehearsalStep[]> = {
  1: [
    ...Array.from({ length: 10 }, () => click('.modal .primary')),
    wait(1200),
  ],
  2: [wait(10_400)],
  3: [
    click('.modal .controls button:first-child'),
    click('.modal .controls button:last-child'),
    wait(2500),
  ],
  4: [wait(5000)],
  5: [openMenu, wait(3000)],
  6: [openMenu, wait(1800), closeMenu, openMenu, wait(2200)],
  7: [scroll, scroll, scroll, scroll],
  8: [scroll, scroll, scroll, scroll, scroll],
  9: [wait(5000)],
  10: [click('.device-band button'), wait(2000), click('.device-band button')],
  11: [
    { target: 'input[type=range]', action: 'slide', value: '95' },
    { target: 'input[type=range]', action: 'slide', value: '7' },
    wait(2000),
  ],
  12: [
    primary,
    { target: '.staged select', action: 'select', value: 'Acne' },
    primary,
    wait(2300),
  ],
  13: [primary, click('.staged summary'), wait(2500)],
  14: [wait(2800), scroll, wait(2300)],
  15: [next, next, next, next, wait(1800)],
  16: [
    ...Array.from({ length: 5 }, (_, i) =>
      click('.simulator .controls button:nth-child(' + (i + 1) + ')'),
    ),
    wait(1700),
  ],
  17: [
    ...Array.from({ length: 5 }, (): RehearsalStep => ({
      target: '.chase button',
      action: 'hover',
    })),
    click('.chase button'),
  ],
  18: [click('.form-intro button'), click('.form button.primary'), wait(2000)],
  19: [
    ...Array.from({ length: 4 }, () => click('[aria-label="Previous month"]')),
    click('.calendar-grid button:nth-last-child(15)'),
  ],
  20: [
    click('.captcha-grid button'),
    click('.captcha .alert button'),
    click('.captcha-grid button'),
  ],
  21: [
    click('[aria-label="Previous month"]'),
    click('[aria-label="Next month"]'),
    click('.calendar-grid button:not(:disabled)'),
    wait(2700),
  ],
  22: [click('.site-exit'), click('.modal .controls button:last-child'), wait(2700)],
  23: [primary, wait(2800)],
  24: [primary, wait(2500)],
  25: [
    click('.staged .wrap button:first-child'),
    click('.staged .wrap button:nth-child(3)'),
    click('.staged .wrap button:nth-child(5)'),
    wait(1900),
  ],
  26: [
    { target: '.dashboard-tools select', action: 'select', value: 'latest' },
    scroll,
    scroll,
    wait(2300),
  ],
  27: [
    click('.modal .controls button:last-child'),
    click('.cookie-list input'),
    wait(2500),
  ],
  28: [close, close, close, close],
  29: [
    click('.chat .wrap button:first-child'),
    click('.chat .wrap button:nth-child(3)'),
    click('.chat .wrap button:last-child'),
  ],
  30: [
    ...['en', 'de', 'mix'].map((value): RehearsalStep => ({
      target: '.staged select',
      action: 'select',
      value,
    })),
    wait(2200),
  ],
  31: [
    click('input[name="loading"]'),
    click('input[name="booking"]'),
    click('input[name="recommendation"]'),
    primary,
    wait(2200),
  ],
  32: [primary, wait(31_000)],
  33: [
    {
      target: '.staged input[type=password]',
      action: 'type',
      value: 'fictional-rehearsal-value',
    },
    primary,
    wait(2200),
  ],
  34: [wait(3200), primary, wait(4100)],
  35: [primary, wait(2400)],
  36: [primary, primary, wait(2700)],
}

export function perform(
  step: RehearsalStep,
  element: HTMLElement | null,
  x: number,
  y: number,
) {
  if (step.action === 'scroll') {
    window.dispatchEvent(new WheelEvent('wheel', { deltaY: 150 }))
    window.scrollBy({ top: 160, behavior: 'smooth' })
    return
  }
  if (!element) return
  if (step.action === 'hover') {
    element.dispatchEvent(
      new PointerEvent('pointermove', {
        bubbles: true,
        clientX: x,
        clientY: y,
      }),
    )
    return
  }
  if (step.action === 'select' && element instanceof HTMLSelectElement) {
    element.value = step.value!
    element.dispatchEvent(new Event('change', { bubbles: true }))
    return
  }
  if (
    (step.action === 'type' || step.action === 'slide') &&
    element instanceof HTMLInputElement
  ) {
    Object.getOwnPropertyDescriptor(
      HTMLInputElement.prototype,
      'value',
    )?.set?.call(element, step.value)
    element.dispatchEvent(new Event('input', { bubbles: true }))
    return
  }
  element.click()
}
