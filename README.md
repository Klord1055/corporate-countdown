# Corporate Countdown

**You’re the CEO. Time is running out. Rewrite history.**

Corporate Countdown is a short, offline historical counterfactual game. Take five decisions during the final days of Blockbuster, Lehman Brothers or Silicon Valley Bank. The scenarios use a small deterministic model: your choices change four illustrative company indicators, and the calendar advances to the historical crisis date.

The outcomes are fictional short-term scenarios. They do not claim that a crisis could have been prevented by one decision, and they are not predictions or financial advice. No real company, lender, investor, buyer, depositor or regulator is represented as having agreed to the choices in the game.

## Play the full game

1. [Download the complete game as one HTML file](https://raw.githubusercontent.com/Klord1055/corporate-countdown/main/Corporate_Countdown.html).
2. Open `Corporate_Countdown.html` in your browser.

No setup, extraction, account, installation or internet connection is needed. If the link opens as text, use **Save link as** to download the file, then open it. To browse or edit the separate source files, download or clone this repository and open `index.html`. Historical reference links are optional.

Choose a campaign, read its briefing, then select one of three actions on each of five dates. The choice effects and daily pressure change Liquidity, Stakeholder Confidence, Business Viability and Funding Flexibility. A higher score means more room to respond. Decisions are not timed in real time.

The cover and campaign scenes use retro low-poly 3D artwork. Each briefing introduces a fictional executive you play as.

## Campaigns and outcomes

- **Blockbuster Inc.** — fictional decision dates September 1–23, 2010; historical Chapter 11 filing September 23, 2010.
- **Lehman Brothers Holdings Inc.** — fictional decision dates September 8–15, 2008; historical Chapter 11 filing September 15, 2008.
- **Silicon Valley Bank** — fictional decision dates March 3–10, 2023; historical bank closure and FDIC receivership on March 10, 2023.

Every campaign has reachable liquidity exhaustion, collapse and stabilization paths. Negotiated restructuring paths are available for all three; a qualified acquisition path is available for all three. Each outcome requires its scenario-specific flags and score conditions; discussing a possible deal does not count as committed financing. Outcomes describe short-term resolutions, not guaranteed survival.

The built-in exhaustive route check evaluates all 243 five-choice sequences per campaign. Current ending counts are:

| Campaign | Liquidity exhaustion | Collapse | Restructuring | Stabilization | Acquisition |
| --- | ---: | ---: | ---: | ---: | ---: |
| Blockbuster | 1 | 144 | 26 | 51 | 21 |
| Lehman Brothers | 1 | 228 | 3 | 10 | 1 |
| Silicon Valley Bank | 2 | 216 | 1 | 20 | 4 |

These counts enumerate choice sequences; they are not outcome probabilities. Each sequence is a game path, not an equally likely real-world scenario.

Scores are fictional 0–100 indicators. They are not real historical financial figures, a balance sheet, a forecast or an empirically calibrated simulation. Depositor funds are not treated as discretionary corporate cash, and the game does not give SVB management control of regulators or deposit insurance.

## Test locally

Node.js is required only to run the tests. No package manager or dependencies are needed.

```sh
node --test tests/engine.test.js
```

The tests cover scenario structure, independent starting state, choice validation and effects, countdown dates, score bounds, immediate failure, prerequisites, replay and complete decision-tree enumeration (243 choice sequences per campaign).

## Files

- `Corporate_Countdown.html` — self-contained, single-file version to open directly; kept in sync with the source by a local test
- `index.html` — accessible page shell and local script references
- `styles.css` — responsive finance-editorial interface
- `scenarios.js` — campaign data and historical source links
- `engine.js` — deterministic simulation logic, also exported for CommonJS tests
- `app.js` — rendering and browser interaction
- `tests/engine.test.js` — built-in Node test suite and exhaustive route checker
- `SOURCES.md` — historical references and verification notes

## Offline use, privacy and cost

The game uses plain HTML, CSS and JavaScript. It has no backend, API calls, analytics, telemetry, cookies, external runtime assets, fonts, package dependencies or automation workflows. The browser makes no network request to play. The historical links are optional and are opened only when selected.

## Publish the source on GitHub

A public source repository is available at [Klord1055/corporate-countdown](https://github.com/Klord1055/corporate-countdown). No license is included, so reuse permissions remain subject to the owner's license choice and applicable third-party rights.

A public source repository does not automatically provide a hosted game URL. Hosting has not been enabled. To publish a direct playable URL later, the repository owner can review GitHub Pages' current limits and deployment method, then open **Settings → Pages**, choose a publishing source for the `main` branch and repository root, and save. Do this only after approving the hosting and any associated deployment or usage implications. If Pages confirms a successful publication, the expected URL is `https://klord1055.github.io/corporate-countdown/`; until then, use the downloadable standalone HTML file. This repository has no project workflow files or runtime service dependencies.

Suggested post title: “I built a free browser game where you take over companies days before a crisis. Can you change corporate history?”

## License

No open-source license is included. Choose and add a license before presenting the source as licensed for reuse. The company names and historical materials remain the property of their respective owners; the game is independent and is not endorsed by the depicted companies.
