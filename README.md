<div align="center">

<img src="docs/logo.png" alt="Logo: a white M on a black circle" width="96" />

# Personal Portfolio

My portfolio website: who I am, the technologies I use, the services I offer, where I have worked and my best projects. It comes in 8 color themes with a dark and a light mode, and a new theme flows over the page like liquid paint.

[![Live Demo](https://img.shields.io/badge/Live_Demo-muddasar--ali.vercel.app-2563eb?style=for-the-badge&logo=vercel&logoColor=white)](https://muddasar-ali.vercel.app/)

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-hand--written-663399?logo=css&logoColor=white)
![WebGL](https://img.shields.io/badge/WebGL-paint_effect-990000?logo=webgl&logoColor=white)
![Nodemailer](https://img.shields.io/badge/Nodemailer-Gmail-EA4335?logo=gmail&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=white)
[![License: MIT](https://img.shields.io/badge/License-MIT-2563eb)](LICENSE)

</div>

<p align="center">
  <img src="docs/screenshots/home.png" alt="Home section, half in the dark mode and half in the light one" width="100%" />
</p>

| About | Skills |
| :---: | :---: |
| ![About section, written like a terminal](docs/screenshots/about.png) | ![Skills section with five moving strips of technology logos](docs/screenshots/skills.png) |
| **Projects** | **Contact** |
| ![Projects section with a screenshot, description and links for each project](docs/screenshots/projects.png) | ![Contact section with the chat, ready to send a sample message](docs/screenshots/contact.png) |

## Table of contents

- [About](#about)
- [Features](#features)
- [More screenshots](#more-screenshots)
- [Editing content](#editing-content)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Deployment](#deployment)
- [License](#license)

## About

I'm Muddasar Ali Ghafoor, a full-stack developer in Lahore, Pakistan. This website introduces me and my work, and gives visitors an easy way to write to me. Each project links to its live site, its code and a full write-up on [CodePlay](https://codeplay-steel.vercel.app/).

The site is built without a CSS framework, UI kit or animation library. The layout, the animations and the paint effect are written by hand, and the texts are in small files, one per section, so updating the site never means searching through components.

## Features

| Section | What it shows |
| --- | --- |
| **Intro** | My name and role for about 3 seconds. A close button or <kbd>Esc</kbd> skips it |
| **Home** | Name, a typing line with my roles, an "Open to work" link to the chat, a button to the projects and social links |
| **About** | A short bio, written like a terminal |
| **Skills** | Technologies with their logos, in five strips that move in opposite directions and stop under the mouse |
| **Services** | What I can build, in cards of different sizes, with what's included and the technologies used |
| **Journey** | Work experience and university, with dates, place and main tasks |
| **Projects** | Six projects, each with a screenshot, a short description, its technologies and links to the details, the live site and the code |
| **Contact** | Email with a copy button, location, reply time, social links and the chat |

There is also a [privacy page](https://muddasar-ali.vercel.app/privacy), and 404 and error pages with dripping paint.

### Highlights

- **8 color themes, dark and light**: Ocean, Lagoon, Emerald, Gold, Sunset, Rose, Violet and Graphite. The choice is remembered, and the page never flashes in the wrong colors while it loads.
- **Liquid paint effect**: a new theme runs over the page as glossy paint, drawn with WebGL.
- **Contact form as a chat**: it asks for a name, an email address and a message, one at a time. Every answer can be changed before sending, and an unfinished message survives a reload.
- **Protected contact route**: messages are checked again on the server, have a length limit and can't put HTML into the email. One visitor can send five messages in ten minutes.
- **Small icon fonts**: a script keeps only the icons the site uses, so visitors download about 16 KB instead of more than 1 MB.
- **Accessible**: works with the keyboard, keeps text readable in every theme and stays calm for visitors who prefer reduced motion.
- **Every screen size**: from small phones to wide desktop screens.
- **No tracking**: no cookies, ads or analytics.

## More screenshots

| Services | Journey |
| :---: | :---: |
| ![Services section with cards of different sizes](docs/screenshots/services.png) | ![Journey section with three jobs and a degree](docs/screenshots/journey.png) |
| **Changing the theme** | **404 page** |
| ![Green paint running over the page while the theme changes from Rose to Emerald](docs/screenshots/paint.png) | ![404 page with the number in dripping paint](docs/screenshots/404.png) |

**All 8 themes, dark and light**

![The home section in all eight color themes, each half dark and half light](docs/screenshots/themes.png)

**On a phone**

<p align="center">
  <img src="docs/screenshots/phone.png" alt="Home, services and projects on a phone" width="80%" />
</p>

## Editing content

The site's texts are in [`content/`](content), with one file per section:

| To change | Edit |
| --- | --- |
| Site address, title and description for Google, menu, social links, intro and footer | [`site.ts`](content/site.ts) |
| Name, typing roles and quote | [`home.ts`](content/home.ts) |
| Bio | [`about.ts`](content/about.ts) |
| Technologies and their logos | [`skills.ts`](content/skills.ts) |
| Services | [`services.ts`](content/services.ts) |
| Jobs and education | [`experience.ts`](content/experience.ts) |
| Projects | [`projects.ts`](content/projects.ts) |
| Email, location and reply time | [`contact.ts`](content/contact.ts) |
| What the chat says | [`chat.ts`](content/chat.ts) |
| Privacy page | [`privacy.ts`](content/privacy.ts) |
| 404 and error pages | [`error-pages.ts`](content/error-pages.ts) |

The colors of the themes are at the top of [`app/globals.css`](app/globals.css), and their names and order are in [`lib/themes.ts`](lib/themes.ts).

### Adding a project

1. Save a screenshot as WebP in `public/projects/`.
2. Add an entry to `projects` in [`content/projects.ts`](content/projects.ts). Its `id` has to match the project's address on CodePlay, because **Details** opens `/projects/<id>` there.
3. For `tech`, use names from [`content/skills.ts`](content/skills.ts), so the logos are found.

### Adding an icon

Icons are written as `fas fa-user` ([Font Awesome](https://fontawesome.com/search?ic=free)) or `devicon-react-original` ([Devicon](https://devicon.dev)). After using a new one, run:

```bash
pnpm icons
```

This adds it to the small icon fonts in `app/icons/`. `pnpm build` stops with a message if an icon is missing.

## Tech stack

| Layer | Technology |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) (App Router) |
| UI | [React 19](https://react.dev) |
| Language | [TypeScript](https://www.typescriptlang.org) in strict mode |
| Styling | Hand-written CSS, one file next to each component |
| Theme effect | WebGL and the [View Transitions API](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API) |
| Email | [Nodemailer](https://nodemailer.com) with Gmail |
| Icons | [Font Awesome Free](https://fontawesome.com) and [Devicon](https://devicon.dev), reduced with [subset-font](https://github.com/papandreou/subset-font) |
| Font | [Playpen Sans](https://fonts.google.com/specimen/Playpen+Sans), served with the site by `next/font` |
| Hosting | [Vercel](https://vercel.com) |

Only four runtime dependencies: `next`, `react`, `react-dom` and `nodemailer`.

## Project structure

```text
app/
├── api/contact/         # Checks the chat's message and sends it by email
├── icons/               # Small icon fonts, made by scripts/icons.mjs
├── privacy/             # Privacy page
├── error.tsx            # Error page (global-error.tsx if the whole layout fails)
├── globals.css          # Theme colors and shared styles
├── layout.tsx           # Metadata, font and the saved theme
├── not-found.tsx        # 404 page
├── page.tsx             # Home page with all sections
└── robots.ts, sitemap.ts
components/              # One folder per section, with its CSS
├── PaintMessage/        # Dripping paint on the 404 and error pages
└── ThemeWidget/         # Theme panel and the liquid paint effect
content/                 # All texts, one file per section
lib/                     # Font, themes and scrolling
public/projects/         # Project screenshots, as WebP
scripts/icons.mjs        # Makes the small icon fonts
docs/                    # Logo and images used in this README
```

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org) 20.9 or later
- [pnpm](https://pnpm.io)

### 1. Clone and install

```bash
git clone https://github.com/MuddasarGhafoor/Personal-Portfolio.git
cd Personal-Portfolio
pnpm install
```

### 2. Set up the email (optional)

Only the contact chat needs this. Without it the site runs normally, but the chat can't send messages.

Copy [`.env.example`](.env.example) to `.env.local` and fill in:

| Variable | Purpose |
| --- | --- |
| `EMAIL_USER` | The Gmail address that sends the messages and receives them |
| `EMAIL_PASS` | An [app password](https://support.google.com/accounts/answer/185833) for that address, not its normal password |

For another email provider, change `host` and `port` in [`app/api/contact/route.ts`](app/api/contact/route.ts).

### 3. Run the site

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the development server |
| `pnpm build` | Check the icons and create a production build |
| `pnpm start` | Serve the production build |
| `pnpm lint` | Check the code with ESLint |
| `pnpm icons` | Make the icon fonts again after using a new icon |

## Deployment

The live version runs on [Vercel](https://vercel.com) at [muddasar-ali.vercel.app](https://muddasar-ali.vercel.app/).

1. Import the repository into [Vercel](https://vercel.com/new).
2. Keep the detected Next.js settings, and add `EMAIL_USER` and `EMAIL_PASS` under **Environment Variables**.
3. Deploy.

If you deploy to a different address, change `url` in [`content/site.ts`](content/site.ts) so link previews and the sitemap point there.

## License

The source code is released under the [MIT License](LICENSE). © 2026 Muddasar Ali Ghafoor.

The content is **not** covered by the license: the texts in `content/`, the images in `public/projects/`, `docs/` and `app/` (share image and favicon), and my name, logo and links. They are © Muddasar Ali Ghafoor, all rights reserved. If you build on this code, please replace them with your own.

The icon fonts in `app/icons/` are made from [Font Awesome Free](https://fontawesome.com/license/free), © Fonticons, Inc. ([SIL OFL 1.1](https://openfontlicense.org)), and [Devicon](https://github.com/devicons/devicon), © 2015 konpa ([MIT](https://github.com/devicons/devicon/blob/master/LICENSE)). The logos they show belong to their owners. Playpen Sans is © The Playpen Sans Project Authors ([SIL OFL 1.1](https://openfontlicense.org)).

---

<div align="center">

Built by [MuddasarGhafoor](https://github.com/MuddasarGhafoor) · [Live demo](https://muddasar-ali.vercel.app/)

</div>
