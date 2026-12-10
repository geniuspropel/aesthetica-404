# Aesthetica 404

A fictional aesthetic medicine clinic for the Christmas party presentation **Building a Website Nobody Can Find, Load, or Use**. The site uses React, TypeScript and Vite. Its clinic photography is generated and its dashboard data is fictional. Forms and chat stay in memory, send no requests, and should be used with made-up values.

## Run locally

Use Node.js 22.12 or later.

```sh
npm ci
npm run dev -- --host 0.0.0.0 --port 3000
```

Open http://localhost:3000. The homepage starts with consent, followed by Revolutionary Loading, the optional speed selection, and the simulated lunch closure. Select **Wake up the server admin** to continue. Try http://localhost:3000/?presenter=true for rehearsal, or http://localhost:3000/?feature=17 to open an isolated feature. The simulated deployment console is available at http://localhost:3000/?page=106.

```sh
npm run build
npm run preview
npx playwright install chromium
npm test
```

The Playwright suite starts its own server on port 3000 when needed. Set `PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium` to use a compatible system Chromium. The suite writes rehearsal screenshots to `screenshots/`.

## Vercel

Import this directory as a Vercel project, select the **Vite** framework preset and use Node.js 22 or later. Vercel runs `npm run build` and serves `dist` according to `vercel.json`. No environment variables or backend services are required. Deploy only once the event team approves production. The in-app **Launch Website** button runs a local performance and changes no deployment.

## Presenter controls

| Control | Effect |
| --- | --- |
| `Ctrl + Shift + P` or `Cmd + Shift + P` | Open or close the presenter panel. Use `?presenter=true` if the browser reserves the keyboard shortcut. |
| Right / Left | Advance or go back one numbered demonstration while presenter mode is active. |
| `R` | Restart the selected demonstration from its initial state. |
| `Esc` | Dismiss simulations immediately and return to the usable clinic homepage. |
| Feature search | Search by number or name. Open a result for an isolated demo or switch its activation state. |
| Presentation Mode | Isolate the current demonstration. Use `?feature=1` through `?feature=36` to bookmark individual demos. |
| Visitor Mode | Combine the enabled gags into one patient journey. Features without an assigned presenter start off. Use Reset entire website to restore the defaults and restart entry. |
| Presenter notes | Read the corporate justification, demonstration instructions, punchline and suggested next stop. |
| Recording mode | Hide the toolbar. Open the shortcut and select Exit recording mode to restore the panel. |
| Click indicators | Show a short gold ring where clicks land. On by default in Visitor View. |
| Start / resume autoplay | Run a timed walkthrough with a simulated pointer. Reopen the panel to pause. Use the manual controls when narrating a feature in detail. |
| Emergency recovery | Restore navigation from any popup, closure, shutdown or simulated deployment. |

Rehearse at 1920 × 1080. For the finale, open **Trigger grand finale**, then click **Launch Website** and leave the screen up through the final achievement banner. The countdown and loading simulations use real time, while the browser tests advance the 30-second shutdown timer with Playwright’s clock.

## Demonstration checklist

Every row has a Playwright browser check. The integration suite separately covers the visitor journey, presenter controls, the finale, physical mobile layout and recording mode.

| # | Demonstration | Live cue | Verification |
| --- | --- | --- | --- |
| 01 | [Enhanced Consent Architecture](http://localhost:3000/?feature=1) | Confirm each prompt. Even the total number of steps changes. | Implemented and browser-tested |
| 02 | [Revolutionary Loading Technology](http://localhost:3000/?feature=2) | Watch the percentage and time estimate. Progress goes backwards, then reaches 103%. | Implemented and browser-tested |
| 03 | [Personalised Internet Speed](http://localhost:3000/?feature=3) | Choose Extremely fast. A faster connection gets more to download. | Implemented and browser-tested |
| 04 | [Website Opening Hours](http://localhost:3000/?feature=4) | Watch the reopening countdown. The website takes a legally mandated lunch break. | Implemented and browser-tested |
| 05 | [Minimalist Mega Menu](http://localhost:3000/?feature=5) | Open the hamburger menu and scroll in both directions. The menu has about 250 links. | Implemented and browser-tested |
| 06 | [Personalised Navigation](http://localhost:3000/?feature=6) | Close and reopen the hamburger menu. Links move to a new location on every opening. | Implemented and browser-tested |
| 07 | [Intelligent Scroll Retention](http://localhost:3000/?feature=7) | Scroll down repeatedly. The page pushes back. | Implemented and browser-tested |
| 08 | [Maximum Branding Consistency](http://localhost:3000/?feature=8) | Scroll down until the logo fills the screen. The clinic disappears behind its own branding. | Implemented and browser-tested |
| 09 | [Inclusive Typography](http://localhost:3000/?feature=9) | Compare the treatment information and copyright. The copyright is the largest text on the page. | Implemented and browser-tested |
| 10 | [Mobile-First Design](http://localhost:3000/?feature=10) | Switch the device preview. Each device insists on the other. | Implemented and browser-tested |
| 11 | [Before-and-After Gallery](http://localhost:3000/?feature=11) | Drag the comparison slider. Both images move together and the result looks worse. | Implemented and browser-tested |
| 12 | [AI Treatment Recommendation Engine](http://localhost:3000/?feature=12) | Choose a concern and request a recommendation. Every unrelated result earns 99.9% confidence. | Implemented and browser-tested |
| 13 | [Transparent Pricing](http://localhost:3000/?feature=13) | Open the price breakdown and expand the disclaimer. £1 becomes £510. | Implemented and browser-tested |
| 14 | [Meet Our Doctors](http://localhost:3000/?feature=14) | Compare the six profiles. The portraits all show the same doctor. | Implemented and browser-tested |
| 15 | [Patient Testimonials](http://localhost:3000/?feature=15) | Cycle through reviews. Every complaint is five stars. | Implemented and browser-tested |
| 16 | [Interactive Treatment Simulator](http://localhost:3000/?feature=16) | Apply several treatments and watch the facelift pull the cheeks and jaw upward. The changes build into an exaggerated transformation. | Implemented and browser-tested |
| 17 | [Intelligent Booking Button](http://localhost:3000/?feature=17) | Approach the button five times. The button finally gives in. | Implemented and browser-tested |
| 18 | [Comprehensive Consultation Form](http://localhost:3000/?feature=18) | Use Auto-fill Demo Data, then submit. A validation error clears all 84 fields. | Implemented and browser-tested |
| 19 | [Date-of-Birth Selector](http://localhost:3000/?feature=19) | Page backwards a month at a time. The calendar starts in December 2026. | Implemented and browser-tested |
| 20 | [Advanced CAPTCHA](http://localhost:3000/?feature=20) | Select an image, then retry. Every selection fails. | Implemented and browser-tested |
| 21 | [Appointment Availability](http://localhost:3000/?feature=21) | Select a date in December 2047. The next availability moves to January 2048. | Implemented and browser-tested |
| 22 | [Advanced Exit-Intent Technology](http://localhost:3000/?feature=22) | Select “Exit website” in the top-right corner. The clinic notes your lack of commitment. | Implemented and browser-tested |
| 23 | [Search Engine Invisibility](http://localhost:3000/?feature=23) | Run the simulated Google search. The clinic has no results. | Implemented and browser-tested |
| 24 | [Maximum Keyword Optimisation](http://localhost:3000/?feature=24) | Run the density analysis. Almost every word is a keyword. | Implemented and browser-tested |
| 25 | [Internal Website Search](http://localhost:3000/?feature=25) | Search for Botox, Contact, Pricing, Doctors or Aesthetica 404. Each search leads somewhere unhelpful. | Implemented and browser-tested |
| 26 | [Performance Optimisation Dashboard](http://localhost:3000/?feature=26) | Filter periods and inspect charts. Failing metrics all receive green indicators. | Implemented and browser-tested |
| 27 | [Granular Cookie Consent](http://localhost:3000/?feature=27) | Manage preferences, reject all or accept all. There are 347 toggles and no easy exit. | Implemented and browser-tested |
| 28 | [Newsletter Retention System](http://localhost:3000/?feature=28) | Close each popup in turn. The invitation returns once more. | Implemented and browser-tested |
| 29 | [Advanced AI Customer Support](http://localhost:3000/?feature=29) | Ask one of the sample questions. The assistant sends you back to itself. | Implemented and browser-tested |
| 30 | [Multilingual Support](http://localhost:3000/?feature=30) | Select English, German or Surprise me. The visible language ignores your choice. | Implemented and browser-tested |
| 31 | [Customer Satisfaction Survey](http://localhost:3000/?feature=31) | Answer all four questions and submit. All responses count as praise. | Implemented and browser-tested |
| 32 | [Sustainable Web Development](http://localhost:3000/?feature=32) | Start the countdown and wait 30 seconds. The site shuts down and clears progress. | Implemented and browser-tested |
| 33 | [Advanced Cybersecurity](http://localhost:3000/?feature=33) | Submit a made-up password. New requirements appear while strength stays at 0%. | Implemented and browser-tested |
| 34 | [Maximum Image Quality](http://localhost:3000/?feature=34) | Reload the image in horizontal strips. A 16-pixel icon is billed at 847 MB. | Implemented and browser-tested |
| 35 | [Forward-Thinking Navigation](http://localhost:3000/?feature=35) | Click the simulated Back button. You move two pages forward. | Implemented and browser-tested |
| 36 | [Advanced Error Handling](http://localhost:3000/?feature=36) | Try returning to the homepage. The button leads to another error. | Implemented and browser-tested |

## Presenter talking points

1. **Enhanced Consent Architecture.** Every visitor has a genuine intention to engage with the brand.
2. **Revolutionary Loading Technology.** Anticipatory engagement gives patients more time to reflect.
3. **Personalised Internet Speed.** Unused bandwidth represents wasted potential.
4. **Website Opening Hours.** Our digital presence is aligned with operational availability.
5. **Minimalist Mega Menu.** Every page is just one click away.
6. **Personalised Navigation.** Returning patients enjoy a fresh experience on every visit.
7. **Intelligent Scroll Retention.** Keep visitors engaged with the most important content.
8. **Maximum Branding Consistency.** Our brand is impossible to overlook.
9. **Inclusive Typography.** Our strategy caters to a wide range of visual preferences.
10. **Mobile-First Design.** Visitors always use the most appropriate device.
11. **Before-and-After Gallery.** We deliver highly noticeable transformations.
12. **AI Treatment Recommendation Engine.** Our AI identifies opportunities patients may not have considered.
13. **Transparent Pricing.** Our entry-level pricing lowers the perceived barrier.
14. **Meet Our Doctors.** A highly diverse team of multidisciplinary specialists.
15. **Patient Testimonials.** Every review contributes positively to our rating.
16. **Interactive Treatment Simulator.** What you see is what you get.
17. **Intelligent Booking Button.** Our CTA qualifies patients based on determination.
18. **Comprehensive Consultation Form.** Only the most committed enquiries make it through.
19. **Date-of-Birth Selector.** Patients cannot accidentally type an invalid date.
20. **Advanced CAPTCHA.** We eliminate both bots and genuine human visitors.
21. **Appointment Availability.** Our booking system communicates exceptional demand.
22. **Advanced Exit-Intent Technology.** Emotionally intelligent retention creates personal reflection.
23. **Search Engine Invisibility.** Exclusivity makes patients feel privileged to discover us.
24. **Maximum Keyword Optimisation.** We eliminated words that do not contribute to rankings.
25. **Internal Website Search.** Patients are encouraged to explore the wider portfolio.
26. **Performance Optimisation Dashboard.** All strategic performance objectives have been exceeded.
27. **Granular Cookie Consent.** Every visitor has unprecedented control.
28. **Newsletter Retention System.** Visitors get multiple opportunities to engage.
29. **Advanced AI Customer Support.** We automate 100% of unresolved enquiries.
30. **Multilingual Support.** A truly international browsing experience.
31. **Customer Satisfaction Survey.** Our research confirms 100% satisfaction.
32. **Sustainable Web Development.** Sustainability takes priority over commercial objectives.
33. **Advanced Cybersecurity.** We protect information by preventing access.
34. **Maximum Image Quality.** Why compromise when the patient cannot see the difference?
35. **Forward-Thinking Navigation.** Our architecture discourages regression.
36. **Advanced Error Handling.** Technical failures become personal growth opportunities.

## Captures

The project includes screenshots of the entry prompt, clinic homepage, closure sign, reordered menu, gallery, recommendations, simulator, CAPTCHA, performance dashboard, mobile preview, 404 page and finale.
