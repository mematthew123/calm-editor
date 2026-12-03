/** A Code Block as the Writing Room stores it: `lines` since plugin 0.8.0, one `code` string before. */
export interface CodeBlockValue {
  lines?: Array<{children?: Array<{text?: string | null}> | null}> | null
  code?: string | null
  language?: string | null
}

/**
 * The code a Code Block holds, as one string. Each line is a plain text block, so the lines are
 * joined with a newline. A block last saved before 0.8.0 still has `code`, until its Post is opened
 * in the room.
 */
export function codeOf(block: CodeBlockValue): string {
  if (Array.isArray(block.lines)) {
    return block.lines
      .map((line) => (line?.children ?? []).map((child) => child?.text ?? '').join(''))
      .join('\n')
  }
  return block.code ?? ''
}
