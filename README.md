# babel-plugin-trailing-closure

This is a Babel plugin that brings trailing closure syntax, similar to that found in Kotlin, to JavaScript and TypeScript.

From:

```js
measureTime`{
  console.log("Hello")
}`
```

To:

```js
measureTime(() => {
  console.log("Hello")
})
```

## Usage

```bash
npm install
npm run build
```

→ See `dist/example.js` for the transpiled output.
