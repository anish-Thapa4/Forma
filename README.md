# Forma 0.2.0

React 19 components, layouts, themes and motion. [Explore the docs](https://anish-thapa4.github.io/Forma/) or [read the developer FAQ](https://anish-thapa4.github.io/Forma/#faq).

## Install in a React app

Run this in your React 19 app with Git installed.

```sh
npm install github:anish-thapa4/Forma#v0.2.0
```

Use a release tag to get the compiled package. Keep imports under `@anish-thapa4/forma`. Commit your manifest and lockfile so teammates and CI install the same revision. No npm account is required.

Import the stylesheet once before your app styles. Use a client component for interactive controls in Next.js.

```jsx
import "@anish-thapa4/forma/styles.css";
import { Button } from "@anish-thapa4/forma";

export default function Example() {
  return <Button variant="primary">Continue</Button>;
}
```

