# Corporate Countdown

**You’re the CEO. Time is running out. Rewrite history.**

Corporate Countdown is a short, offline historical counterfactual game. Take five decisions during the final days of Blockbuster, Lehman Brothers or Silicon Valley Bank. The scenarios use a small deterministic model: your choices change four illustrative company indicators, and the calendar advances to the historical crisis date.

The outcomes are fictional short-term scenarios. They do not claim that a crisis could have been prevented by one decision, and they are not predictions or financial advice. No real company, lender, investor, buyer, depositor or regulator is represented as having agreed to the choices in the game.

## Play

For the simplest launch, [download `Corporate_Countdown.html`](https://raw.githubusercontent.com/Klord1055/corporate-countdown/main/Corporate_Countdown.html) (right-click the link and choose **Save link as**), then open the file in a current desktop or mobile browser. It is a self-contained copy of the game and needs no extraction, server, account, installation or internet connection. To browse or edit the source files, extract the project ZIP and open `index.html`; keep it beside `styles.css`, `scenarios.js`, `engine.js` and `app.js`. Historical source links open only if you choose them.

Choose a campaign, read its briefing, then select one of three actions on each of five dates. The choice effects and daily pressure change Liquidity, Stakeholder Confidence, Business Viability and Funding Flexibility. A higher score means more room to respond. Decisions are not timed in real time.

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

- `Corporate_Countdown.html` — self-contained, single-file version to open directly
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

To publish manually, create a new public repository named `corporate-countdown`, then upload the files and commit them through GitHub’s web interface, or use Git locally after setting that new repository as the remote. Do not upload `.git` internals if using the web interface. No repository, hosting or automation was created by this project session.

A public source repository does not automatically provide a hosted game URL. GitHub Pages can be evaluated and enabled separately by the repository owner; review its current limits and settings first. This project does not include GitHub Actions, Pages configuration, hosted runners or automatic deployment.

Suggested post title: “I built a free browser game where you take over companies days before a crisis. Can you change corporate history?”

## License

No open-source license is included. Choose and add a license before presenting the source as licensed for reuse. The company names and historical materials remain the property of their respective owners; the game is independent and is not endorsed by the depicted companies.
