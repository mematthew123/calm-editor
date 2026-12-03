import {describe, expect, it} from 'vitest'
import {codeOf} from './code'

const line = (...texts: string[]) => ({children: texts.map((text) => ({text}))})

describe('codeOf', () => {
  it('joins the lines of a Code Block, keeping indentation and blank lines', () => {
    expect(codeOf({lines: [line('const a = 1'), line(''), line('  return a')]})).toBe(
      'const a = 1\n\n  return a',
    )
  })

  it('joins the parts of a line that is stored as several', () => {
    expect(codeOf({lines: [line('const ', 'a')]})).toBe('const a')
  })

  it('reads a block saved before 0.8.0, which has one string', () => {
    expect(codeOf({code: 'a\nb'})).toBe('a\nb')
  })

  it('prefers the lines when a block has both', () => {
    expect(codeOf({lines: [line('new')], code: 'old'})).toBe('new')
  })

  it('is empty for a block with neither', () => {
    expect(codeOf({})).toBe('')
    expect(codeOf({lines: null, code: null})).toBe('')
  })
})
