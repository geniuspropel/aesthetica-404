import { expect, test, type Page } from '@playwright/test'
import { consent } from '../src/catalog'

const btn = (page: Page, name: string) =>
  page.getByRole('button', { name, exact: true })
const dialog = (page: Page) => page.getByRole('dialog')
const entry = async (page: Page) => {
  for (const [, label] of consent) await btn(page, label).click()
}
const capture = (page: Page, name: string) =>
  page.screenshot({
    path: 'screenshots/' + name + '.png',
    animations: 'disabled',
  })
const inspect = (
  id: number,
  title: string,
  check: (page: Page) => Promise<void>,
) => {
  test(String(id).padStart(2, '0') + ' ' + title, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text())
    })
    await page.goto('/?feature=' + id)
    await check(page)
    expect(errors).toEqual([])
  })
}
inspect(
  1,
  'Consent counter changes and every confirmation is separate',
  async (page) => {
    await expect(dialog(page)).toContainText('Step 1 of 8')
    await expect(page.locator('main h1')).toContainText('Beauty Beyond')
    for (const [, label] of consent.slice(0, 4)) await btn(page, label).click()
    await expect(dialog(page)).toContainText('Step 5 of 12')
    for (const [, label] of consent.slice(4)) await btn(page, label).click()
    await expect(dialog(page)).toHaveCount(0)
    await page.goto('/?page=1')
    await expect(page.getByRole('heading', { name: '404 — Page not found.' })).toBeVisible()
    await expect(dialog(page)).toHaveCount(0)
  },
)
test('Closing the homepage consent lightbox continues to loading', async ({
  page,
}) => {
  await page.goto('/')
  await btn(page, 'Close dialog').click()
  await expect(dialog(page)).toContainText('Starting up')
})

inspect(2, 'Loading goes backwards, overshoots and completes', async (page) => {
  for (const value of [
    '35%',
    '78%',
    '99%',
    '99.1%',
    '99.2%',
    '12%',
    '87%',
    '103%',
    'Calculating remaining loading time…',
  ]) {
    await expect(
      dialog(page).getByRole('heading', { name: value, exact: true }),
    ).toBeVisible()
  }
  await expect(dialog(page)).toHaveCount(0)
})
inspect(3, 'Fast connections download bigger fictional files', async (page) => {
  await btn(page, 'Slow').click()
  await expect(dialog(page)).toContainText('25 MB')
  await btn(page, 'Extremely fast').click()
  await expect(dialog(page)).toContainText('847 GB')
  await btn(page, 'Continue').click()
  await expect(dialog(page)).toHaveCount(0)
})
inspect(4, 'Clinic is closed for lunch with a live countdown', async (page) => {
  const clock = page.locator('.closed strong')
  await expect(
    page.getByText(
      'Our website is currently enjoying its legally mandated lunch break.',
    ),
  ).toBeVisible()
  const start = await clock.innerText()
  await expect(clock).not.toHaveText(start)
  await capture(page, 'closed')
})
inspect(5, 'Mega menu renders 250 browsable working links', async (page) => {
  await btn(page, 'Open menu').first().click()
  await expect(page.locator('.mega-grid a')).toHaveCount(250)
  const overflow = await page
    .locator('.mega-scroll')
    .evaluate((el) => [
      el.scrollWidth >= el.clientWidth,
      el.scrollHeight >= el.clientHeight,
    ])
  expect(overflow).toEqual([true, true])
  await page.locator('.mega-grid a').first().click()
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
})
inspect(
  6,
  'Mega menu reorders deterministically on reopening',
  async (page) => {
    const open = () => btn(page, 'Open menu').first().click()
    await open()
    const before = await page.locator('.mega-grid a').allTextContents()
    await btn(page, 'Close menu').click()
    await open()
    const after = await page.locator('.mega-grid a').allTextContents()
    expect(after).not.toEqual(before)
    await capture(page, 'mega-menu')
    await page.reload()
    await open()
    expect(await page.locator('.mega-grid a').allTextContents()).toEqual(before)
  },
)
inspect(
  7,
  'Scroll moves back and Escape restores normal browsing',
  async (page) => {
    await page.evaluate(() => window.scrollTo(0, 400))
    await page.mouse.wheel(0, 1)
    await expect(page.getByRole('status')).toContainText(
      'missed some important content above',
    )
    expect(await page.evaluate(() => window.scrollY)).toBeLessThan(400)
    await page.keyboard.press('Escape')
    await expect(page.getByRole('status')).toHaveCount(0)
  },
)
inspect(8, 'Sticky branding grows to 80 percent', async (page) => {
  await page.evaluate(() => window.scrollTo(0, 950))
  await expect(page.locator('header')).toHaveAttribute('style', /80vh/)
})
inspect(9, 'Typography display uses at least 15 sizes', async (page) => {
  const sizes = await page
    .locator('.type-chaos span')
    .evaluateAll((els) => els.map((el) => getComputedStyle(el).fontSize))
  expect(new Set(sizes).size).toBeGreaterThanOrEqual(15)
  await expect(page.getByText('© AESTHETICA 404')).toBeVisible()
})
inspect(
  10,
  'Simulated mobile and desktop trade contradictory advice',
  async (page) => {
    await expect(page.getByText(/optimal browsing experience/)).toBeVisible()
    await btn(page, 'Preview mobile').click()
    await expect(page.getByText(/optimal mobile experience/)).toBeVisible()
    await btn(page, 'Preview desktop').click()
    await expect(page.getByText(/optimal browsing experience/)).toBeVisible()
  },
)
inspect(
  11,
  'Comparison translates both photos by the same amount',
  async (page) => {
    const images = page.locator('.gallery img')
    await expect(images).toHaveCount(2)
    const initial = await images.first().getAttribute('style')
    await page.getByRole('slider').press('ArrowRight')
    await expect(images.first()).not.toHaveAttribute('style', initial!)
    expect(await images.first().getAttribute('style')).toBe(
      await images.last().getAttribute('style'),
    )
    await capture(page, 'gallery')
  },
)
inspect(
  12,
  'Every AI concern produces the specified wrong answer',
  async (page) => {
    for (const [concern, result] of [
      ['Wrinkles', 'Hair transplant'],
      ['Hair loss', 'Breast augmentation'],
      ['Double chin', 'Teeth whitening'],
      ['Lip volume', 'Knee replacement'],
      ['Tired appearance', 'Go to bed'],
      ['Dry skin', 'Purchase a humidifier'],
      ['Acne', 'Clear your browser cookies'],
    ]) {
      await page.getByRole('button', { name: /^Your concern,/ }).click()
      await page.getByRole('group', { name: 'Your concern' }).getByRole('button', { name: concern, exact: true }).click()
      await btn(page, 'Get recommendation').click()
      await expect(
        page.getByRole('heading', { name: result, exact: true }),
      ).toBeVisible()
      await expect(page.getByText('99.9% confidence')).toBeVisible()
    }
    await capture(page, 'recommendations')
  },
)
inspect(13, 'The £1 consultation becomes £510', async (page) => {
  await btn(page, 'View pricing details').click()
  await expect(page.getByText('£510', { exact: true })).toBeVisible()
  await page
    .getByText('Additional pricing information', { exact: true })
    .click()
  await expect(
    page.getByText(
      'Additional fees may apply when additional fees are applied.',
    ),
  ).toBeVisible()
})
inspect(14, 'Six doctors reuse a transformed portrait', async (page) => {
  const images = page.locator('.doctor-grid img')
  await expect(images).toHaveCount(6)
  expect(
    new Set(
      await images.evaluateAll((els) =>
        els.map((el) => el.getAttribute('src')),
      ),
    ).size,
  ).toBe(1)
  expect(
    new Set(
      await images.evaluateAll((els) =>
        els.map(
          (el) => getComputedStyle(el).transform + getComputedStyle(el).filter,
        ),
      ),
    ).size,
  ).toBe(6)
})
inspect(15, 'Every terrible testimonial retains five stars', async (page) => {
  const quotes = []
  for (let i = 0; i < 5; i++) {
    quotes.push(await page.locator('blockquote').innerText())
    await expect(page.locator('.stars svg')).toHaveCount(5)
    await btn(page, 'Next review').click()
  }
  expect(new Set(quotes).size).toBe(5)
  await expect(
    page.getByText('100% patient satisfaction', { exact: true }),
  ).toBeVisible()
})
inspect(16, 'Treatments accumulate and Facelift raises the cheeks', async (page) => {
  const nose = page.locator('.simulator path[stroke="#985d55"]')
  const initialNose = await nose.getAttribute('d')
  const illustration = page.locator('.simulator > svg')
  const initialFace = await illustration.innerHTML()
  await expect(btn(page, 'Undo')).toBeDisabled()
  await expect(btn(page, 'Reset')).toBeDisabled()
  for (const treatment of [
    'Botox',
    'Lip fillers',
    'Facelift',
    'Rhinoplasty',
    'Cheek fillers',
  ])
    await btn(page, treatment).click()
  await expect(page.getByRole('status')).toContainText('5 applied')
  expect(initialNose).toMatch(/^M207 199/)
  await expect(nose).not.toHaveAttribute('d', initialNose!)
  expect(await nose.getAttribute('transform')).toBeNull()
  await expect(page.locator('.simulator circle[fill="#c77676"]')).toHaveCount(2)
  await expect(page.locator('.simulator circle[fill="#c77676"]').first()).toHaveAttribute('cy', '215')
  await capture(page, 'simulator')
  await btn(page, 'Undo').click()
  await expect(page.getByRole('status')).toContainText('Rhinoplasty · 4 applied')
  await expect(page.locator('.simulator circle[fill="#c77676"]').first()).toHaveAttribute('r', '13')
  await btn(page, 'Reset').click()
  await expect(page.getByRole('status')).toHaveText('No treatments applied yet.')
  expect(await illustration.innerHTML()).toBe(initialFace)
  await expect(btn(page, 'Undo')).toBeDisabled()
  await expect(btn(page, 'Reset')).toBeDisabled()
  const shapes = []
  for (let i = 0; i < 5; i++) {
    await btn(page, 'Rhinoplasty').click()
    shapes.push(await nose.getAttribute('d'))
  }
  expect(new Set([initialNose, ...shapes]).size).toBe(6)
  expect(shapes[3]).toBe('M210 199V235')
  await btn(page, 'Rhinoplasty').click()
  await expect(nose).toHaveAttribute('d', shapes[0]!)
  await btn(page, 'Undo').click()
  await expect(nose).toHaveAttribute('d', shapes[4]!)
})
inspect(17, 'Booking button flees the pointer five times', async (page) => {
  const book = btn(page, 'Book Now')
  for (let i = 1; i <= 5; i++) {
    await book.hover()
    await expect(
      page.getByText(new RegExp('Booking attempts: ' + i)),
    ).toBeVisible()
    await page.mouse.move(2, 150)
    await page.waitForTimeout(350)
  }
  await book.click()
  await expect(
    page.getByRole('heading', { name: 'Consultation form', exact: true }),
  ).toBeVisible()
})
inspect(
  18,
  'All 84 required fields clear after a fictional validation failure',
  async (page) => {
    await expect(page.locator('.field-grid input[required]')).toHaveCount(84)
    await btn(page, 'Auto-fill Demo Data').click()
    await expect(page.locator('.field-grid input').first()).toHaveValue(
      'Alex Example',
    )
    await btn(page, 'Submit consultation request').click()
    await expect(page.getByRole('alert')).toContainText(
      'Preferred paperclip finish',
    )
    expect(
      await page
        .locator('.field-grid input')
        .evaluateAll((els) =>
          els.every((el) => !(el as HTMLInputElement).value),
        ),
    ).toBe(true)
  },
)
inspect(
  19,
  'Date of birth starts in December 2026 and moves back by one month',
  async (page) => {
    await expect(
      page.getByRole('heading', { name: 'December 2026' }),
    ).toBeVisible()
    await btn(page, 'Previous month').click()
    await expect(
      page.getByRole('heading', { name: 'November 2026' }),
    ).toBeVisible()
    await btn(page, '15').click()
    await expect(page.getByText('15 November 2026')).toBeVisible()
  },
)
inspect(
  20,
  'CAPTCHA rejects the first selection and starts a new challenge',
  async (page) => {
    await expect(page.locator('.captcha-grid button')).toHaveCount(9)
    await capture(page, 'captcha')
    await btn(page, 'Potato').click()
    await expect(
      page.getByText('Incorrect. Please prove you are human again.'),
    ).toBeVisible()
    await btn(page, 'Try another challenge').click()
    await expect(
      page.getByRole('heading', {
        name: /emotionally available vacuum cleaner/,
      }),
    ).toBeVisible()
  },
)
inspect(
  21,
  'Appointments are unavailable before December 2047 and then move to January',
  async (page) => {
    await btn(page, 'Previous month').click()
    await expect(btn(page, '1')).toBeDisabled()
    await btn(page, 'Next month').click()
    await expect(
      page.getByRole('heading', { name: 'December 2047' }),
    ).toBeVisible()
    await btn(page, '1').click()
    await expect(
      page.getByText('This appointment was just booked by another patient.'),
    ).toBeVisible()
    await expect(
      page.getByRole('heading', { name: 'January 2048' }),
    ).toBeVisible()
  },
)
inspect(
  22,
  'Exit intent opens only from the header button',
  async (page) => {
    await expect(dialog(page)).toHaveCount(0)
    await page.mouse.move(200, 200)
    await page.mouse.move(200, 3)
    await expect(dialog(page)).toHaveCount(0)
    await btn(page, 'Exit website').click()
    await expect(dialog(page)).toContainText(
      'Are you sure you want to leave with your current face?',
    )
    await btn(page, 'Yes, I have given up on myself.').click()
    await expect(dialog(page)).toContainText(
      'Your lack of commitment has been noted.',
    )
    await btn(page, 'Dismiss').click()
    await btn(page, 'Exit website').click()
    await expect(dialog(page)).toBeVisible()
  },
)
inspect(23, 'Simulated Google results are empty', async (page) => {
  await expect(page.getByText('Disallow: /', { exact: false })).toBeVisible()
  await expect(page.getByText(/<meta name="robots"/)).toBeVisible()
  await btn(page, 'Simulate Google search').click()
  await expect(page.getByText('No results found.')).toBeVisible()
})
inspect(
  24,
  'Keyword analysis reports near total optimisation',
  async (page) => {
    await btn(page, 'Analyse keyword density').click()
    await expect(page.getByText('99.8% keyword density')).toBeVisible()
  },
)
inspect(
  25,
  'Internal search misroutes all five sample queries',
  async (page) => {
    for (const [term, result] of [
      ['Botox', '4,827 results'],
      ['Contact', 'Contact us by fax'],
      ['Pricing', 'Privacy policy'],
      ['Doctors', 'Cookie policy'],
      ['Aesthetica 404', 'Did you mean Lumière Aesthetics?'],
    ]) {
      await page.getByLabel('Search the clinic').fill(term)
      await page
        .locator('.staged form')
        .getByRole('button', { name: 'Search' })
        .click()
      await expect(
        page.getByRole('heading', { name: result, exact: true }),
      ).toBeVisible()
      if (term === 'Botox') {
        await btn(page, 'Next results').click()
        await expect(page.locator('ol')).toHaveAttribute('start', '6')
      }
    }
    await page
      .getByRole('main')
      .getByRole('button', { name: 'Contact', exact: true })
      .click()
    await expect(
      page.getByRole('heading', { name: 'Contact us by fax' }),
    ).toBeVisible()
    await expect(page.getByText('Our fax number is available upon request by fax.')).toBeVisible()
  },
)
inspect(
  26,
  'Performance dashboard renders and filters 12 KPI cards and eight charts',
  async (page) => {
    await expect(page.locator('.kpis .card')).toHaveCount(12)
    await expect(page.locator('.charts .chart')).toHaveCount(8)
    await page
      .getByRole('button', { name: 'Dec: 100%', exact: true })
      .first()
      .focus()
    await expect(
      page.getByText('Dec · 100%', { exact: true }).first(),
    ).toBeVisible()
    await capture(page, 'dashboard')
    await page.getByRole('button', { name: /^Metrics,/ }).click()
    await btn(page, 'Traffic & conversion').click()
    await expect(page.locator('.charts .chart')).toHaveCount(4)
    await page.getByRole('button', { name: /^Period,/ }).click()
    await btn(page, 'Latest three points').click()
    await expect(
      page.getByRole('button', { name: 'Jan: 12,000', exact: true }),
    ).toHaveCount(0)
  },
)
inspect(
  27,
  'Cookie preferences contain 347 switches and both exit traps',
  async (page) => {
    await btn(page, 'Manage Preferences').click()
    await expect(page.getByRole('checkbox')).toHaveCount(347)
    await page.getByRole('checkbox').first().check()
    await expect(dialog(page)).toContainText('1 enabled')
    await btn(page, 'Back').click()
    await btn(page, 'Reject All').click()
    await expect(dialog(page)).toContainText(
      'Why do you want to damage your browsing experience?',
    )
    await btn(page, 'Reconsider').click()
    await btn(page, 'Accept All').click()
    await expect(dialog(page)).toContainText(
      'Would you like additional premium cookies?',
    )
    await btn(page, 'Regular cookies are enough').click()
    await expect(dialog(page)).toHaveCount(0)
  },
)
inspect(
  28,
  'Newsletter runs through the entire bounded close loop',
  async (page) => {
    await btn(page, 'Close dialog').click()
    await expect(dialog(page)).toContainText('Why did you close our newsletter popup?')
    await page.getByRole('button', { name: /^Reason,/ }).click()
    await btn(page, 'I miss the newsletter already').click()
    await expect(page.getByRole('button', { name: /^Reason,/ })).toContainText('I miss the newsletter already')
    await btn(page, 'Close dialog').click()
    await expect(dialog(page)).toContainText('How satisfied were you with our popup experience?')
    await page.getByRole('button', { name: /^Satisfaction,/ }).click()
    await btn(page, 'Very extremely satisfied').click()
    await btn(page, 'Close dialog').click()
    await expect(dialog(page)).toContainText('One more opportunity to subscribe.')
    await btn(page, 'Close dialog').click()
    await expect(dialog(page)).toHaveCount(0)
  },
)
inspect(
  29,
  'Aesthetica AI returns fixed and fallback answers',
  async (page) => {
    await btn(page, 'How much is Botox?').click()
    await expect(page.locator('.chat-log')).toContainText(
      'Have you considered visiting our website?',
    )
    await btn(page, 'Can I book an appointment?').click()
    await expect(page.locator('.chat-log')).toContainText(
      'I am unable to understand your request.',
    )
    await btn(page, 'Can I speak to a human?').click()
    await expect(page.locator('.chat-log')).toContainText(
      'Please try again in 2028.',
    )
    await btn(page, 'I need help with the chatbot.').click()
    await expect(page.locator('.chat-log')).toContainText(
      'please contact our chatbot.',
    )
    await page.getByLabel('Your question').fill('Is this working?')
    await btn(page, 'Send').click()
    await expect(page.locator('.chat-log')).toContainText(
      'Have you tried closing the website and opening it again?',
    )
    const scroll = await page.locator('.chat-log').evaluate((log) => ({
      top: log.scrollTop,
      remaining: log.scrollHeight - log.clientHeight - log.scrollTop,
    }))
    expect(scroll.top).toBeGreaterThan(0)
    expect(Math.abs(scroll.remaining)).toBeLessThanOrEqual(1)
  },
)
inspect(
  30,
  'Language selector produces German, French and mixed navigation',
  async (page) => {
    const picker = page.getByRole('button', { name: /^Demonstration language,/ })
    const main = page.getByRole('main')
    await picker.press('ArrowDown')
    await expect(main.getByRole('button', { name: 'English', exact: true })).toBeFocused()
    await page.keyboard.press('Escape')
    await expect(picker).toBeFocused()
    await expect(picker).toHaveAttribute('aria-expanded', 'false')
    await picker.click()
    await main.getByRole('button', { name: 'English', exact: true }).click()
    await expect(btn(page, 'Beratung buchen')).toBeVisible()
    await picker.click()
    await main.getByRole('button', { name: 'German', exact: true }).click()
    await expect(btn(page, 'Réserver une consultation')).toBeVisible()
    const footer = page.getByRole('contentinfo')
    await footer.getByRole('button', { name: /^Language,/ }).click()
    await footer.getByRole('button', { name: 'Surprise me', exact: true }).click()
    await expect(btn(page, 'Reservar consulta')).toBeVisible()
    await expect(btn(page, 'Behandlungen')).toBeVisible()
  },
)
inspect(
  31,
  'All satisfaction choices result in a perfect chart',
  async (page) => {
    await expect(page.getByRole('radio')).toHaveCount(12)
    await page.getByLabel('Saved it for my next visit').check()
    await page.getByLabel('A valuable lesson in rejection').check()
    await btn(page, 'Submit response').click()
    await expect(page.getByRole('progressbar')).toHaveCount(0)
    await page.getByLabel('My enemies, with a glowing endorsement').check()
    await page.getByLabel('I woke up the server admin. Sorry about your sandwich.').check()
    await btn(page, 'Submit response').click()
    await expect(page.getByRole('progressbar')).toHaveAttribute('value', '100')
    await expect(page.getByText('All feedback has been translated into praise.')).toBeVisible()
  },
)
inspect(
  32,
  'Shutdown after 30 seconds can restart the entry flow',
  async (page) => {
    await page.clock.install()
    await btn(page, 'Start shutdown countdown').click()
    await page.clock.fastForward(30_100)
    await expect(
      page.getByRole('heading', {
        name: 'Website shutting down to conserve energy.',
      }),
    ).toBeVisible()
    await btn(page, 'Restart Website').click()
    await expect(dialog(page)).toContainText(consent[0][0])
  },
)
inspect(
  33,
  'Submitting a password adds requirements with strength fixed at zero',
  async (page) => {
    await expect(page.locator('.staged li')).toHaveCount(7)
    for (let i = 0; i < 2; i++) {
      await page.getByLabel('Fictional password').fill('fictional-demo-value')
      await btn(page, 'Validate password').click()
      await expect(page.locator('.staged li')).toHaveCount(8 + i)
      await expect(page.getByRole('progressbar')).toHaveAttribute('value', '0')
    }
  },
)
inspect(34, 'Image quality panel reloads ten animated strips', async (page) => {
  await expect(page.getByText('847 MB')).toBeVisible()
  await expect(page.locator('.strip-photo > div')).toHaveCount(10)
  await expect(page.locator('.strip-photo > div').last()).toHaveCSS(
    'opacity',
    '1',
  )
  await btn(page, 'Reload image').click()
  await expect(page.locator('.strip-photo > div').last()).toHaveCSS(
    'opacity',
    '0',
  )
})
inspect(35, 'Simulated back advances two pages', async (page) => {
  await btn(page, 'Back').click()
  await expect(
    page.getByRole('heading', { name: 'Face treatments', exact: true }),
  ).toBeVisible()
  await expect(page.getByRole('status')).toContainText(
    'Backward navigation is incompatible',
  )
})
inspect(36, 'Return home repeats a simulated 404', async (page) => {
  await btn(page, 'Return to Homepage').click()
  await expect(page.getByRole('status')).toContainText('Recovery attempt 1')
  await expect(
    page.getByRole('heading', { name: '404 — Page not found.' }),
  ).toBeVisible()
  await capture(page, '404')
})
test('Visitor journey reaches cookies, newsletter, booking and the consultation form', async ({
  page,
}) => {
  await page.clock.setFixedTime(new Date(2026, 11, 8, 10, 0, 0))
  await page.goto('/')
  await capture(page, 'entry')
  await expect(page.locator('.click-mark')).toHaveCount(0)
  await entry(page)
  await expect(page.locator('.click-mark')).toHaveCount(1)
  await expect(dialog(page)).toContainText('Starting up')
  await expect(page.locator('.closed')).toContainText('lunch break', { timeout: 13_000 })
  await btn(page, 'Wake up the server admin').click()
  await expect(page.locator('.closed')).toHaveCount(0)
  await btn(page, 'Reject All').click()
  await btn(page, 'Confirm damage').click()
  for (let i = 0; i < 4; i++) await btn(page, 'Close dialog').click()
  await expect(dialog(page)).toHaveCount(0)
  await capture(page, 'clinic')
  await btn(page, 'Book Consultation').first().click()
  for (let i = 0; i < 6; i++) {
    await btn(page, 'Book Now').focus()
    await page.keyboard.press('Enter')
  }
  await expect(
    page.getByRole('heading', { name: 'Consultation form' }),
  ).toBeVisible()
  await btn(page, 'Auto-fill Demo Data').click()
  await expect(page.locator('.field-grid input').first()).toHaveValue('Alex Example')
  await expect(page.locator('.field-grid input').last()).toHaveValue('Demo response 84')
  await btn(page, 'Exit website').click()
  await expect(dialog(page)).toContainText('your current face?')
  await page.keyboard.press('Escape')
  await expect(dialog(page)).toHaveCount(0)
  await expect(
    page.getByRole('heading', { name: /Beauty Beyond/ }),
  ).toBeVisible()
})
test('Presenter controls, keyboard shortcuts, notes and finale recovery', async ({
  page,
}) => {
  await page.goto('/?presenter=true')
  const panel = page.getByRole('complementary', { name: 'Presenter controls' })
  await expect(panel.locator('.feature-list li')).toHaveCount(36)
  await expect(panel.getByRole('button', { name: 'Open script' })).toHaveCount(36)
  const searchFeature = panel.locator('.feature-list li').filter({
    has: page.getByRole('button', { name: /25 Internal Website Search/ }),
  })
  await searchFeature.getByRole('button', { name: 'Open script' }).click()
  await expect(searchFeature.locator('.feature-script')).toContainText('send them a fax')
  await expect(searchFeature.locator('.feature-script')).toBeVisible()
  await searchFeature.getByRole('button', { name: 'Close script' }).click()
  await expect(searchFeature.locator('.feature-script')).toBeHidden()
  await expect(panel.locator('.feature-group h3')).toHaveText([
    'Sergiu’s features',
    'Levie’s features',
    'Nenad’s features',
    'Cindy’s features',
    'Off features',
  ])
  for (const [presenter, count] of Object.entries({ Sergiu: 5, Levie: 6, Nenad: 6, Cindy: 5 })) {
    const assigned = panel.locator('.feature-list li').filter({
      has: page.getByText(presenter, { exact: true }),
    })
    await expect(assigned).toHaveCount(count)
    await expect(assigned.locator('.feature-toggle[aria-pressed=true]')).toHaveCount(count)
  }
  await expect(panel.locator('.feature-toggle[aria-pressed=false]')).toHaveCount(14)
  for (const [presenter, order] of [
    ['Levie', ['05', '11', '12', '29', '30', '31']],
    ['Nenad', ['16', '17', '18', '22', '24', '33']],
    ['Cindy', ['13', '15', '20', '25', '26']],
  ] as const) {
    const group = panel.locator('.feature-group').filter({
      has: page.getByRole('heading', { name: presenter + '’s features' }),
    })
    await expect(group.locator('.feature-row > button:first-child > span')).toHaveText([...order])
  }
  await btn(page, 'Presenter notes').click()
  await expect(panel.getByText('Direct rehearsal link')).toBeVisible()
  await page.getByLabel('Feature search').fill('Typography')
  await expect(panel.locator('.feature-list li')).toHaveCount(1)
  await page.keyboard.press('ArrowRight')
  await expect(
    panel.getByText('1. Enhanced Consent Architecture'),
  ).toBeVisible()
  await panel.getByRole('button', { name: /09 Inclusive Typography/ }).click()
  await expect(page.locator('.type-chaos')).toBeVisible()
  await page.keyboard.press('ArrowRight')
  await expect(
    page.getByRole('heading', { name: 'Mobile-First Design', exact: true }),
  ).toBeVisible()
  await page.keyboard.press('ArrowLeft')
  await expect(page.locator('.type-chaos')).toBeVisible()
  await page.keyboard.press('r')
  await expect(page.locator('.type-chaos')).toBeVisible()
  await page.keyboard.press('Control+Shift+p')
  await btn(page, 'Disable all features').click()
  await expect(page.getByText('Demonstration deactivated.')).toBeVisible()
  await btn(page, 'Enable all features').click()
  await btn(page, 'Trigger grand finale').click()
  await btn(page, 'Launch Website').click()
  await expect(page.locator('.finale-fireworks')).toHaveCount(0)
  await expect(
    page.getByText('Removing unnecessary accessibility features…'),
  ).toBeVisible()
  await expect(
    page.getByText('100% OF STRATEGIC OBJECTIVES ACHIEVED'),
  ).toBeVisible({ timeout: 15_000 })
  await expect(page.getByText('Nobody can find it.')).toBeVisible()
  await expect(page.getByText('Nobody can load it.')).toBeVisible()
  await expect(page.getByText('Nobody can use it.')).toBeVisible()
  const fireworks = page.locator('.finale-fireworks')
  await expect(fireworks.locator('.firework-burst')).toHaveCount(10)
  await expect(fireworks).toBeVisible()
  await capture(page, 'finale')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(fireworks).toBeHidden()
  await expect(page.getByText('100% OF STRATEGIC OBJECTIVES ACHIEVED')).toBeVisible()
  await page.keyboard.press('Control+Shift+p')
  await btn(page, 'Emergency recovery').click()
  await expect(
    page.getByRole('heading', { name: /Beauty Beyond/ }),
  ).toBeVisible()
})
test('Physical mobile layout, recording mode and click indicators', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/?feature=10&presenter=true')
  await btn(page, 'Close presenter controls').click()
  await expect(page.getByText(/optimal mobile experience/)).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    390,
  )
  await capture(page, 'mobile')
  await page.keyboard.press('Control+Shift+p')
  await expect(btn(page, 'Click indicators')).toHaveAttribute('aria-pressed', 'false')
  await btn(page, 'Click indicators').click()
  await btn(page, 'Recording mode').click()
  await expect(btn(page, 'Presenter')).toHaveCount(0)
  await btn(page, 'Preview desktop').click()
  await expect(page.locator('.click-mark')).toHaveCount(1)
  await page.keyboard.press('Control+Shift+p')
  await btn(page, 'Exit recording mode').click()
  await expect(
    page.getByRole('complementary', { name: 'Presenter controls' }),
  ).toBeVisible()
})
test('Autoplay moves the simulated pointer, can pause and resumes its current demo', async ({
  page,
}) => {
  await page.goto('/?feature=15&presenter=true')
  await btn(page, 'Start / resume autoplay').click()
  await expect(page.locator('.auto-cursor')).toBeVisible()
  await expect(page.locator('blockquote')).toContainText('internet in 1998')
  await page.keyboard.press('Control+Shift+p')
  await btn(page, 'Pause autoplay').click()
  await expect(page.locator('.auto-cursor')).toHaveCount(0)
  await btn(page, 'Start / resume autoplay').click()
  await expect(page.locator('blockquote')).toContainText('additional wrinkles')
  await page.keyboard.press('Escape')
  await expect(page.locator('.auto-cursor')).toHaveCount(0)
})

test('Presenter can skip onboarding and recover from a visitor lunch closure', async ({
  page,
}) => {
  await page.clock.setFixedTime(new Date(2026, 11, 8, 13, 0, 0))
  await page.goto('/')
  await expect(dialog(page)).toBeFocused()
  await page.keyboard.press('Control+Shift+p')
  await btn(page, 'Activate Personalised Internet Speed').click()
  await btn(page, 'Skip entry confirmations').click()
  await expect(dialog(page)).toContainText('Starting up')
  await btn(page, 'Skip loading screen').click()
  await btn(page, 'Fast').click()
  await btn(page, 'Continue').click()
  await expect(
    page.getByRole('heading', { name: 'Sorry, website closed for lunch' }),
  ).toBeVisible()
  await expect(page.locator('.closed strong')).toContainText(
    /0[01]:[0-5][0-9]:[0-5][0-9]/,
  )
  await btn(page, 'Emergency recovery').click()
  await expect(
    page.getByRole('heading', { name: /Beauty Beyond/ }),
  ).toBeVisible()
})
