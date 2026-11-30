# Documentation conventions

This file defines the TSDoc style used by every hand-written
`.ts` and `.tsx` file. `npm run structure` checks the file headers.

Use short, direct sentences in English. Prefer active voice.
Keep documentation lines within 65 characters.

## File header

Every file starts with one TSDoc header. The header describes the
file, not a single declaration.

```typescript
/**
 * @summary
 * Calculates the portfolio target allocation.
 *
 * @remarks
 * The target is a decimal ratio between zero and one.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */
```

Required tags:

- `@summary` — one or two sentences. Start on the line below
  the tag. End each sentence with a period.
- `@author` — always `Moisés Reis`.
- `@date` — the date the file was added, in `YYYY-MM-DD` form.

Optional tag:

- `@remarks` — constraints, edge cases or implementation notes.
  Start on the line below the tag.

A file header does not use `@explanation`, `@example`, `@param`,
`@returns` or `@throws`. Do not repeat `@author` or `@date` below
the header.

## Declaration docs

Document exported classes, interfaces, functions, methods and
components with a TSDoc block. Do not add `@author` or `@date` to
a declaration block.

```typescript
/**
 * @summary
 * Creates a portfolio from the given payload.
 *
 * @param input - Values used to build the portfolio.
 *
 * @returns The persisted portfolio.
 *
 * @throws ValidationError when the payload is invalid.
 */
export class CreatePortfolioUseCase {
  // ...
}
```

Allowed tags, in this order:

1. `@summary` — required. Describe what the declaration does.
2. `@remarks` — optional. Add constraints or edge cases.
3. `@param` — one line per parameter or prop.
4. `@returns` — describe the value or rendered element.
5. `@throws` — one line per error type.
6. `@example` — a short, valid usage example.

Put a blank line between tag sections. Start `@summary` and
`@remarks` on the line below the tag. A short `@param` may start
on the tag line; align continuation lines with its text.

```typescript
 * @param userId - Owner whose portfolios are queried.
 *                 The id must be a non-empty string.
```

## React components

A component file uses `.tsx` and a kebab-case file name. The
component export uses `PascalCase`. Document the `Props` object
through `@param`, using the `props.` prefix for each field, and
describe the rendered element with `@returns`.

```typescript
interface PortfolioTableProps {
  entries: PortfolioEntry[]
  onSelect: (id: string) => void
}

/**
 * @summary
 * Renders portfolio entries in a table.
 *
 * @param props - Props of the component.
 * @param props.entries - Rows to display.
 * @param props.onSelect - Callback for row selection.
 *
 * @returns The rendered table element.
 */
function PortfolioTable(props: PortfolioTableProps) {
  return <div>{props.entries.length}</div>
}
```

## Variables

Use `//` comments for constants and variables. Keep them to one
or two short lines. Do not use TSDoc tags on variables.

```typescript
// Maximum number of rows returned by a paged query.
const MAX_PAGE_SIZE = 100
```

## Proper nouns

Write proper nouns and framework names in plain English. Use
inline code for API names, file suffixes and values. Bold markup
is not required.

## Checklist

- [ ] The file has one header with `@summary`, `@author` and
      `@date`.
- [ ] The header starts with `@summary` and has no member tags.
- [ ] `@author` is `Moisés Reis` and `@date` uses `YYYY-MM-DD`.
- [ ] Each exported declaration has a concise `@summary`.
- [ ] Only `@summary`, `@remarks`, `@param`, `@returns`,
      `@throws` and `@example` appear in TSDoc blocks.
- [ ] Tag sections have a blank line between them.
- [ ] Every sentence ends with a period.
- [ ] Lines stay within 65 characters.
- [ ] Variables use `//` comments, not TSDoc tags.
