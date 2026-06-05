# Lamiya Rampurawala — Portfolio v2

> Discipline in the code. Drama in the outcome.

Personal portfolio for [Lamiya Rampurawala](https://github.com/LamiyaR) — M.S. Computer Science (AI) at CSU Sacramento. Editorial / Gossip Girl × Silicon Valley aesthetic. Live at **[lamiyar.github.io](https://lamiyar.github.io/)**.

## Stack

- **React 18** + **Vite 7** + **Tailwind CSS 3**
- **Framer Motion** for animation
- **cmdk** for the command palette
- **lucide-react** for icons
- **Fraunces** + **Inter** + **JetBrains Mono** via Google Fonts

## What's in here

### Sections
Hero · Featured Projects · About (Mumbai → Sacramento → next) · Journey map · Timeline · Experience + Leadership · Education + Coursework · Skills matrix · Live GitHub Dashboard · Achievements · Community · Contact · Recruiter Mode (full-screen overlay)

### Wow features
- Command palette (⌘K) with section navigation + "spotted" easter egg
- Dark / light mode with system preference + localStorage persistence
- Live GitHub data (cached 10 min, fallback snapshot)
- Animated SVG Mumbai → Dubai → Sacramento journey map
- Achievement counters with IntersectionObserver
- Konami code (↑↑↓↓←→←→BA) → Upper East Side mode
- Custom 404 page
- OG card (SVG)
- Reduced-motion respect throughout
- Skip-to-content + focus rings + ARIA labels

### Files
```
src/
  App.jsx                 # composition root
  theme.js                # brand color constants
  contexts/
    ThemeContext.jsx      # dark/light state + persistence
  hooks/
    useReducedMotion.js
    useCountUp.js         # animated counters
    useGithub.js          # live GitHub API + cache + fallback
  data/                   # single source of truth
    projects.js
    experience.js
    education.js
    skills.js
    achievements.js
    community.js
    quotes.js
  components/             # reusable
    Header.jsx
    Footer.jsx
    Modal.jsx
    TiltCard.jsx
    QuoteTicker.jsx
    SealLink.jsx
    ThemeToggle.jsx
    CommandPalette.jsx
    KonamiCode.jsx
  sections/               # page sections
    Hero.jsx
    About.jsx
    Projects.jsx
    Journey.jsx
    Timeline.jsx
    Experience.jsx
    Education.jsx
    Skills.jsx
    GithubDashboard.jsx
    Achievements.jsx
    Community.jsx
    Contact.jsx
    RecruiterMode.jsx
  utils/
    clsx.js
```

## Run locally

```bash
npm install
npm run dev          # → http://localhost:5173 (needs Node 20.19+)
# or
npm run build && npm run preview   # → http://localhost:4173 (any Node 20+)
```

## Deploy

See [DEPLOY.md](./DEPLOY.md).

## Strategy

See [STRATEGY.md](./STRATEGY.md) for the redesign decisions, voice rules, IA, section copy, and feature backlog.

---

*Built with React, caffeine, and pure audacity.*
