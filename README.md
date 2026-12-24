# Portfolio ✨

[Personal portfolio](https://github.com/radmanesh/portfolio) built with [Next.js](https://nextjs.org/) 16 and [Contentlayer](https://contentlayer.dev/), originally based on [ahmedsomaa/portfolio](https://github.com/ahmedsomaa/portfolio).

## Built With

- [Next.js](https://nextjs.org/) for bootstrapping the project.
- [Contentlayer](https://contentlayer.dev/) for content management.
- [Tailwindcss](https://tailwindcss.com/) for styling.
- [Shiki](https://shiki.style/) for syntax highlighting.
- [Lucide React](https://lucide.dev/) for icons.
- [Shadcn/ui](https://ui.shadcn.com/) for components.
- [Enhanced version of shadcn-button component](https://enhanced-button.vercel.app/) for better shadcn buttons.
- [Origin UI](https://originui.com/) for extended shadcn components.
- [Deployment](https://vercel.com/) for deployment.

## Running Locally

```sh
git clone https://github.com/radmanesh/portfolio
cd portfolio
npm install
npm run content:build && npm run dev
```

Set `OPENAI_API_KEY` in `.env.local` to use AI analysis in the Emotion-Reactive Avatar. Without it, the
demo falls back to its built-in rules.

## Testing

The browser tests run against a production build and need no API keys:

```sh
npx playwright install chromium
npm run build:test
npm run test:e2e
```

Pull requests also run a security scan: [CodeQL](https://codeql.github.com/) checks the code, and a
dependency review fails if the change adds a package with a serious known vulnerability.

## Analytics and cookies

Visits are counted with [Vercel Web Analytics](https://vercel.com/docs/analytics), which sets no cookies.

Google Analytics 4 and Microsoft Clarity are optional. Each is switched on by an environment variable,
and is loaded only after a visitor accepts it in the consent banner:

```bash
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
NEXT_PUBLIC_CLARITY_PROJECT_ID=xxxxxxxxxx
```

With neither set, the site has no banner, because there is nothing to ask about. The banner is
[Silktide Consent Manager](https://github.com/silktide/consent-manager), copied into
`public/vendor/silktide/`. Its colours and wording were chosen on silktide.com and are set in
`app/globals.css` and `components/shared/consent-manager.tsx`. It loads only what `components/shared/consent-manager.tsx` lists, so any other
script that sets non-essential cookies has to be added there.

## How to use

### Fonts

I use 4 font variables. Change them to your own styles in `app/layout.tsx`.

- `font-logo` for the website's logo.
- `font-display` for the landing page headline.
- `font-sans` for the website's body.
- `font-mono` for code blocks.

### Content

Replace my content under the `/content` directory with yours. This includes:

- Navigation items.
- Social links.
- Projects.
- Education & Experience.
- Lab Experiments.

### Projects

Add your projects in `/content/projects.tsx`. Each project should have:

- `id`: Unique identifier (string)
- `title`: Project name
- `group`: `"Research"`, `"Tools"` or `"Platforms"` (the sections on `/projects`)
- `logo`: Icon component from `lucide-react` (e.g., `<Bot className="project-logo" />`)
- `period`: When you worked on it (e.g., `"Jun 2025 to Oct 2026"`)
- `description`: Brief project description
- `featured`: Boolean to show on homepage
- `question`: (Optional) The question the project tries to answer
- `metrics`: (Optional) Results, each with a `value` and a `label`
- `status`: (Optional) A caveat readers should know (e.g., `"Beta"`)
- `links`: (Optional) Links, each with a `label` and an `href`
- `tags`: (Optional) Array of tag strings (e.g., `["React", "TypeScript"]`)

Projects appear in the order they are listed.

Example:
```tsx
{
  id: "my-project",
  group: "Tools",
  featured: true,
  title: "My Project",
  period: "2026",
  logo: <Code className="project-logo" />,
  question: "What does this project find out?",
  description: "A brief description of the project.",
  metrics: [{ value: "200", label: "test cases" }],
  links: [{ label: "Code", href: "https://github.com/username/project" }],
  tags: ["React", "Next.js", "TypeScript"],
}
```

### Lab Experiments

Add experiments in three steps:

1. **Add experiment metadata** in `/content/labs.tsx`:
   - `id`: Unique identifier
   - `slug`: URL-friendly identifier (used in `/lab/[slug]`)
   - `url`: (Optional) Address of an external app; the card links there and needs no `/lab` page
   - `githubUrl`: (Optional) Repository link
   - `title`: Experiment name
   - `logo`: Icon component from `lucide-react`
   - `mode`: "page" or "modal" (usually "page")
   - `description`: Brief description

2. **Create experiment component** in `/components/lab/experiments/[slug].tsx`:
   - Export a default React component
   - Implement your interactive experiment

3. **Register the experiment** in `/components/lab/registry.tsx`:
   - Import your component
   - Add entry: `"slug": { title: "Title", Component: YourComponent }`

Example:
```tsx
// content/labs.tsx
{
  id: "1",
  slug: "my-experiment",
  title: "My Experiment",
  logo: <Sparkles className="project-logo" />,
  mode: "page",
  description: "An interactive experiment description.",
}

// components/lab/experiments/my-experiment.tsx
export default function MyExperiment() {
  return <div>Your experiment UI here</div>;
}

// components/lab/registry.tsx
import MyExperiment from "@/components/lab/experiments/my-experiment";

export const LAB_REGISTRY = {
  "my-experiment": { title: "My Experiment", Component: MyExperiment },
  // ... other experiments
};
```

### Blog Posts

I use contentlayer alongside mdx. Delete the files under `/posts`, and add your own.

### Syntax Highlighting

I made a custom code block component `/components/shared/code-block.tsx` using shiki. Change your
light & dark themes there.
