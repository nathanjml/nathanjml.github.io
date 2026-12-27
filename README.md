# Portfolio
## Commands

Run these from this folder. The Node version is pinned in `mise.toml`.

| Command | What it does |
|---|---|
| `npm run dev` | Starts the site at http://localhost:4321 and reloads as you edit |
| `npm run build` | Builds the finished site into `dist/` |
| `npm run preview` | Serves the built `dist/` folder, to check it before publishing |
| `npm run check` | Type-checks the code and the content files |
| `npm run check:content` | Lists every placeholder still in the built site (run after `npm run build`) |

## Where to write

| What | File |
|---|---|
| Name, title, hero summary, skills, links | `src/data/resume.ts` |
| A role: its home page row and its own page | `src/content/experience/<role>.md` |
| A project: its home page card and its own page | `src/content/projects/<project>.md` |

Each Markdown file has two parts. The lines between the `---` marks at the top are settings
(title, dates, stack, the short summary for the home page). Everything below is the page itself:
start a section with `## Heading`, a sub-block with `### Heading`.

Text in `[SQUARE BRACKETS AND CAPITALS]` is a placeholder waiting for real copy.

### Screenshots

1. Put the image files in the project's folder, e.g. `src/content/projects/obex/`.
2. In `src/content/projects/obex.md`, remove the `# ` in front of the `cover:` and `gallery:`
   lines and set the file names.

`cover` is the main screenshot (top of the card and of the project page). `gallery` images show
in the Screenshots section of the project page, and open larger when clicked. Until they are
set, grey labelled areas show where each one goes.

### Adding a role or project

Copy an existing `.md` file in the same folder and rename it. The file name becomes the address:
`src/content/projects/my-app.md` is served at `/projects/my-app/`. Set `order` to place it.

## Layout of the code

```
src/
  data/resume.ts        facts used on more than one page
  content/              the Markdown files above
  content.config.ts     the fields each Markdown file must have
  components/           React components (rendered to HTML at build time)
  layouts/Base.astro    <head>, top navigation, footer
  pages/                index.astro (home), experience/[slug].astro, projects/[slug].astro
  styles/global.css     colors, fonts, and the styling of the Markdown pages
```
