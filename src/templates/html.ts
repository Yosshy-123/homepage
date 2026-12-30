/** Markup that is already safe to insert. Only `html` creates it. */
export class Html {
  constructor(readonly value: string) {}
}

type Value = string | number | Html | readonly Html[]

const escape = (text: string) => text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)

const toMarkup = (value: Value): string => {
  if (value instanceof Html) return value.value
  if (Array.isArray(value)) return value.map(toMarkup).join('')
  return escape(String(value))
}

/** Escapes every interpolated string, so GitHub-sourced text can't inject markup. */
export const html = (strings: TemplateStringsArray, ...values: Value[]) =>
  new Html(strings.reduce((out, part, i) => out + toMarkup(values[i - 1]) + part))
