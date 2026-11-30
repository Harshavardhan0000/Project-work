# SHIP IT! Arcade

A tiny pixel-art flight game set over Idea City. Collect bright ideas, dodge the bugs, and keep your little startup in the air.

## Play online

- **Game:** [Open the arcade](https://ship-it-arcade-practical-nwb0vs9aj.vercel.app/)
- **Score API:** [View API details](https://ship-it-arcade-practical-nwb0vs9aj.vercel.app/api/score)

## How to play

- Move with **arrow keys** or **W A S D**.
- Press **P** to pause or resume.
- On touch screens, drag to fly.
- Collect gold ideas for **+100** points and dodge bugs for **+25**.

## Run locally

Requires Node.js 18 or newer. Start the app with the Vercel development server:

```sh
npx vercel dev
```

## Score API

`GET /api/score` returns API details. `POST /api/score` validates a run summary and returns a badge:

```json
{
  "score": 725,
  "ideas": 6,
  "bugsDodged": 5,
  "seconds": 24
}
```

## Check the API logic

```sh
node check.js
```

## Project files

- `index.html` — responsive game and canvas rendering
- `api/score.js` — score validation and run badges
- `check.js` — small API self-check
- `submission.html` — practical links and live output preview
