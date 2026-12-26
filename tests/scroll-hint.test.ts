import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

const css = readFileSync(new URL('../src/index.css', import.meta.url), 'utf8')
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8')

test('viewport meta stays width=device-width', () => {
  assert.match(
    html,
    /<meta name="viewport" content="width=device-width, initial-scale=1\.0" \/>/,
  )
})

test('scroll hint stays hidden by default and on desktop pointers', () => {
  assert.match(css, /\.scroll-hint \{\s*display: none;/)
  assert.doesNotMatch(css, /@media \(max-width: 720px\) \{\s*\.scroll-hint/)
  assert.match(
    css,
    /@media \(hover: none\) and \(pointer: coarse\) \{\s*\.scroll-hint \{\s*display: inline-flex;/,
  )
})

test('scroll hint uses leaf-green formatting and stays hidden in print', () => {
  assert.match(css, /\.scroll-hint::before \{\s*content: "↔" \/ "";/)
  assert.match(css, /background: var\(--leaf-soft\);/)
  assert.match(css, /border-left: 3px solid var\(--leaf-dark\);/)
  assert.match(css, /@media print \{[\s\S]*\.scroll-hint \{\s*display: none;/)
  assert.match(css, /@media \(forced-colors: active\) \{[\s\S]*\.scroll-hint,/)
})
