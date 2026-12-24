# ansi

A lightweight ANSI escape code library for JavaScript and TypeScript.

## Installation

**Bun**
```bash
bun add @mahdidevroom/ansi
```

**Npm**
```bash
npm install @mahdidevroom/ansi
```

### Troubleshooting

#### npm 12.x:
```bash
npm install github:mahdidevroom/pie --allow-git=all
```

Or

```bash
npm config set allow-git=all
npm i github:mahdidevroom/ansi
```

#### npm 11.x:
```bash
npm install github:mahdidevroom/ansi --userconfig=/dev/null
```



## Usage

```ts
import ansi from '@mahdidevroom/ansi';

console.log(ansi.red + 'Hello World' + ansi.reset);
```