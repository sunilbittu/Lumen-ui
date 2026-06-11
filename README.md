# Lumen UI

A modern, accessible **React component library** inspired by [Uber's Base design
system](https://base.uber.com/), built the **shadcn** way — on top of
[Radix UI](https://www.radix-ui.com/) primitives, [Tailwind CSS](https://tailwindcss.com/),
and [class-variance-authority](https://cva.style/). Ships as a real, installable
npm package so you can reuse the same components across all of your projects.

- ♿️ **Accessible** — keyboard navigation, focus management and ARIA come from Radix.
- 🎨 **Themeable** — clean, high-contrast neutral palette with built-in light/dark mode via CSS variables.
- 📦 **Drop-in** — ships ESM + CJS + TypeScript types and a **prebuilt stylesheet**. No Tailwind required in the consuming app.
- 🧩 **Composable** — small, unstyled-where-it-counts primitives you compose, not monolithic widgets.
- ⚛️ **RSC-ready** — bundle carries the `"use client"` directive, so it works in the Next.js App Router out of the box.

## Installation

```bash
npm install lumen-ui
# peer dependencies (if not already in your project)
npm install react react-dom
```

## Quick start

Import the stylesheet **once** at the root of your app, then use the components anywhere:

```tsx
// app entry (e.g. main.tsx / app/layout.tsx)
import "lumen-ui/styles.css";
```

```tsx
import { Button, Card, CardHeader, CardTitle, CardContent, Input, Label } from "lumen-ui";

export function SignInCard() {
  return (
    <Card className="w-[360px]">
      <CardHeader>
        <CardTitle>Sign in</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="you@example.com" />
        </div>
        <Button className="w-full">Continue</Button>
      </CardContent>
    </Card>
  );
}
```

That's it — the prebuilt CSS includes all design tokens and the utility classes
every component needs, so the components are fully styled without any Tailwind
setup in your project.

## Dark mode

Tokens are defined for both light and dark. Toggle dark mode by adding the
`dark` class to a root element — or use the included `ThemeProvider`:

```tsx
import { ThemeProvider, useTheme, Button } from "lumen-ui";
import "lumen-ui/styles.css";

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <Button
      variant="outline"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      {resolvedTheme === "dark" ? "Light" : "Dark"} mode
    </Button>
  );
}

export function App() {
  return (
    <ThemeProvider defaultTheme="system">
      <ThemeToggle />
    </ThemeProvider>
  );
}
```

## Toasts

Render `<Toaster />` once near the root, then call `toast()` from anywhere:

```tsx
import { Toaster, useToast, Button } from "lumen-ui";

function Example() {
  const { toast } = useToast();
  return (
    <Button onClick={() => toast({ title: "Saved", description: "Your changes were saved." })}>
      Save
    </Button>
  );
}

// at the root:
// <Example />
// <Toaster />
```

## Using Tailwind in your app (optional)

If your project already uses Tailwind and you'd like your own utility classes to
share Lumen UI's design tokens, extend the exported preset and point `content`
at the library so its classes are generated alongside yours:

```ts
// tailwind.config.ts
import type { Config } from "tailwindcss";
import lumenPreset from "lumen-ui/tailwind-preset";

export default {
  presets: [lumenPreset],
  content: [
    "./src/**/*.{ts,tsx}",
    "./node_modules/lumen-ui/dist/**/*.js",
  ],
} satisfies Config;
```

When you go this route you can either keep importing the prebuilt `lumen-ui/styles.css`
or recreate the token layer yourself — the prebuilt stylesheet alone is enough
for most apps.

## Components

| Category | Components |
| --- | --- |
| **Actions** | `Button`, `DropdownMenu`, `Tooltip` |
| **Forms** | `Input`, `Textarea`, `Label`, `Checkbox`, `RadioGroup`, `Switch`, `Select` |
| **Data display** | `Card`, `Badge`, `Avatar`, `Separator`, `Skeleton`, `Progress`, `Spinner` |
| **Feedback** | `Alert`, `Toast` / `Toaster` (`useToast`, `toast`) |
| **Overlays** | `Dialog`, `DropdownMenu`, `Tooltip` |
| **Navigation / disclosure** | `Tabs`, `Accordion` |
| **Theming** | `ThemeProvider`, `useTheme` |
| **Utilities** | `cn` (Tailwind-aware class merge) |

### `Button` variants & sizes

```tsx
<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="destructive">Delete</Button>
<Button variant="link">Link</Button>

<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>
<Button size="icon" aria-label="Settings"><SettingsIcon /></Button>
```

Use `asChild` to render the button styles on another element (e.g. a link):

```tsx
<Button asChild>
  <a href="/dashboard">Go to dashboard</a>
</Button>
```

## Local development

```bash
npm install      # install dependencies
npm run build    # build dist (JS + types + CSS)
npm run dev      # rebuild JS on change
npm run typecheck
```

The library is bundled with [tsup](https://tsup.egoist.dev/). `dist/` contains:

- `index.js` / `index.cjs` — ESM & CJS bundles (with `"use client"`)
- `index.d.ts` — TypeScript declarations
- `styles.css` — prebuilt, minified stylesheet (tokens + utilities)
- `tailwind-preset.js` — shareable Tailwind preset

## License

[MIT](./LICENSE)
