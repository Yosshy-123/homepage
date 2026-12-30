import { head } from './head'
import { home } from './home'
import { notFound } from './notFound'

/** Fills an HTML entry file at build time. No JavaScript reaches the browser. */
export function render(document: string, isNotFound: boolean) {
  const slots: Record<string, string> = {
    '<!--head-->': head(isNotFound).value,
    '<!--body-->': (isNotFound ? notFound() : home()).value,
  }
  return document.replace(/<!--(?:head|body)-->/g, (slot) => slots[slot])
}
