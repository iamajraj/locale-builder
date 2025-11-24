# locale-builder

A CLI tool to automate internationalization (i18n) file translations. It takes a single English source file and generates translated locale files for multiple languages using open-source translation engines.

## Features

- **Single Source of Truth**: Manage only your English file.
- **Nested Key Support**: Preserves deep object structures.
- **Incremental Translation**: Only translates new or missing keys.
- **Smart Merging**: Keeps existing manual translations.
- **Multiple Formats**: Supports JSON, YAML, and TypeScript exports.
- **Online Translation**: Uses Google Translate (via `google-translate-api-x`) - no API key required.
- **Type Preservation**: Preserves non-string values (numbers, booleans) without modification.

## Installation

```bash
npm install -g locale-builder
# or run directly with npx
npx locale-builder --help
```

## Usage

### Basic Usage

Translate `en.json` to Spanish and French using Google Translate:

```bash
locale-builder translate locales/en.json --target es,fr
```

### Options

| Option     | Alias | Description                        | Default        |
| ---------- | ----- | ---------------------------------- | -------------- |
| `--target` | `-t`  | Target languages (comma separated) | Required       |
| `--output` | `-o`  | Output directory                   | Same as source |
| `--mock`   |       | Use mock translator (for testing)  | `false`        |

### Examples

**Using Google Translate:**

```bash
locale-builder translate src/locales/en.ts -t de,it
```

**Using Mock mode (for testing structure):**

```bash
locale-builder translate en.json -t es --mock
```

## Project Structure

- `src/core`: Core logic and file handlers.
- `src/adapters`: Translation engine adapters.
- `src/utils`: Helper utilities.

## Development

1. Clone the repo
2. `npm install`
3. `npm run build`
4. `npm test`

## License

MIT
