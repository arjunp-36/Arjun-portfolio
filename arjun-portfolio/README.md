# Arjun P — Premium 3D Portfolio

A complete, colourful, interactive 3D personal portfolio.
**No Node.js. No npm. No build tools. Just open index.html.**

## How to run

1. Double-click `index.html` in Chrome or Edge — that's it.

> **Tip:** If Three.js 3D shapes don't appear (some browsers block CDN requests on `file://`),
> right-click the folder → "Open with Live Server" (VS Code extension) or just drag
> `index.html` into Chrome. The CSS fallback shapes always show regardless.

## Customise your content

Edit **`data.js`** — all portfolio content lives there:

| Section | What to change |
|---|---|
| `personal` | name, bio, email, GitHub URL, LinkedIn URL |
| `skills` | categories and skill names/levels |
| `projects` | title, description, links, tech stack |
| `education` | degree, institution, CGPA |
| `certifications` | certification title and issuer |

No other file needs to be touched for content changes.

## Add your assets

| Asset | Where to put it |
|---|---|
| Profile photo | `images/profile.jpg` ✅ already added |
| Resume PDF | `resume.pdf` (add your actual PDF here) |

The View Resume button opens `resume.pdf` in a new tab.
The Download CV button downloads it as `Arjun_P_Resume.pdf`.

## File structure

```
arjun-portfolio/
├── index.html      ← Entry point (open this)
├── style.css       ← All styles
├── main.js         ← Builds all section HTML from data.js
├── animations.js   ← Cursor, scroll effects, card tilt, navbar
├── three-scene.js  ← Three.js 3D hero (graceful WebGL fallback)
├── data.js         ← All portfolio content (edit this)
├── images/
│   └── profile.jpg
└── resume.pdf      ← Add your resume here
```
