<a id="readme-top"></a>

<img
  id="header"
  src="https://capsule-render.vercel.app/api?type=waving&color=0:00AD95,100:2F81F7&height=220&section=header&text=Daily%20Seed&fontSize=60&fontColor=ffffff&animation=fadeIn&fontAlignY=38&desc=Random%20daily%20seed%20generator%20w/%20local%20and%20global%20time.&descAlignY=58"
  alt="Daily Seed"
/>

<p align="center">
  <a href="https://www.npmjs.com/package/daily-seed">
    <img alt="NPM package" src="https://img.shields.io/npm/v/daily-seed?style=plastic&logo=npm&label=NPM">
  </a>
  <a href="https://github.com/null-austin/daily-seed-npm">
    <img alt="GitHub repository" src="https://img.shields.io/badge/GitHub-dailyseed-181717?style=plastic&logo=github">
  </a>
  <a href="https://codeberg.org/austinsdk/dailyseed">
    <img alt="Codeberg repository" src="https://img.shields.io/badge/Codeberg-dailyseed-2185D0?style=plastic&logo=codeberg">
  </a>
</p>

**Daily Seed** generates deterministic hashes from strings and provides local, global, and forced date values for daily-seeded applications.

## Features

- Deterministic 64-bit xxHash string hashing
- Local date formatting in the America/Chicago timezone
- Global date lookup with an in-memory cache
- Forced dates for deterministic tests and previews
- Built-in TypeScript declarations for JavaScript users
- Node.js 18+ support

## Installation

```bash
npm install daily-seed
```

## Quick start

```js
import { getDate, hashString, setForcedDate } from "daily-seed";

const seed = await hashString("Hello, World!");
console.log(seed);

const localDate = await getDate(false);
console.log(localDate);

const globalDate = await getDate(true);
console.log(globalDate);
```

## API

### `hashString(value)`

Returns a Promise containing a deterministic 64-bit hash string.

```js
const hash = await hashString("daily seed");
// Example: "c49aacf8080fe47f"
```

**Parameters**

- `value: string` - The string to hash.

**Returns**

- `Promise<string>`

### `getDate(global?)`

Gets the current date using local or global time.

```js
const localDate = await getDate(false);
const globalDate = await getDate(true);
```

**Parameters**

- `global?: boolean` - Use global time lookup when `true`; use local device time in the America/Chicago timezone when `false`. Defaults to `true`.

**Returns**

- `Promise<string | Date>`

Local and forced date values are formatted strings. A successful global lookup returns a `Date`; if all global sources are unavailable, the function falls back to local time.

### `setForcedDate(date)`

Overrides date lookup for testing or previews. Once set, `getDate()` returns the forced date regardless of the `global` argument.

```js
setForcedDate(new Date("2024-01-01T00:00:00Z"));

const date = await getDate(false);
// "Monday, January 1, 2024 at 6:00:00 PM CST"
```

Pass `null` to clear the forced date:

```js
setForcedDate(null);
```

**Parameters**

- `date: Date | null`

**Returns**

- `void`

### `forcedDate`

The currently forced date, or `null` when no forced date is active.

```js
import { forcedDate } from "daily-seed";
```

## Date behavior

| Call | Behavior |
| --- | --- |
| `getDate(false)` | Formats local device time in America/Chicago |
| `getDate(true)` | Uses a cached/global Chicago time source, then falls back to local time |
| `setForcedDate(date)` | Forces subsequent `getDate()` calls to use the supplied date |
| `setForcedDate(null)` | Clears the forced date |

Global requests are cached. When the cached Chicago date is still on the same calendar day, it is adjusted for elapsed time and returned without another network request.

## TypeScript

The package includes declarations for its public API. Common declarations include `DateMode`, `TimeCache`, and `TimeAPIResponse`.

```ts
import { getDate, hashString } from "daily-seed";

const seed: string = await hashString("daily");
const date: string | Date = await getDate(true);
```

## Development

```bash
npm install
npm test
npm run typecheck
```

## Links

- [NPM package](https://www.npmjs.com/package/daily-seed)
- [GitHub](https://github.com/null-austin/dailyseed)
- [Codeberg](https://codeberg.org/austinsdk/dailyseed)

## License

MIT

## Contributors
Please make sure to push to the primary repo @ [codeberg](https://codeberg.org/Austinsdk/dailyseed/)

<p align="right">
  <a href="#readme-top">Back to top</a>
</p>
