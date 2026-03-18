import type { BubbleSide, ScriptMessage } from './types'

const DEFAULT_SCRIPT = `left|Mia|Did you see the new AI agent launch list?\nright|Jay|Yeah — everybody wants polished demo screenshots now.\nleft|Mia|Make this look like a real product teaser.\nright|Jay|Done. Swap themes, tweak text, and ship it.`

export function parseScript(input: string): ScriptMessage[] {
  return input
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line, index) => {
      const [rawSide, rawAuthor, ...rest] = line.split('|')
      const text = rest.join('|').trim()
      const side = normalizeSide(rawSide)
      const author = rawAuthor?.trim() || `User ${index + 1}`

      if (!text) {
        throw new Error(`Line ${index + 1} is missing message text.`)
      }

      return {
        id: `${index}-${author}`,
        author,
        side,
        text,
        timestamp: side === 'left' ? '09:41' : '09:42',
      }
    })
}

function normalizeSide(value?: string): BubbleSide {
  const side = value?.trim().toLowerCase()
  return side === 'right' ? 'right' : 'left'
}

export function downloadJson(filename: string, payload: unknown) {
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: 'application/json',
  })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename
  anchor.click()
  URL.revokeObjectURL(url)
}

export { DEFAULT_SCRIPT }
