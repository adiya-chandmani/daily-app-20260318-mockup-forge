import { describe, expect, it } from 'vitest'
import { parseScript } from './lib'

describe('parseScript', () => {
  it('parses multiple lines into messages', () => {
    const result = parseScript('left|Mia|hello\nright|Jay|world')

    expect(result).toHaveLength(2)
    expect(result[0]).toMatchObject({ author: 'Mia', side: 'left', text: 'hello' })
    expect(result[1]).toMatchObject({ author: 'Jay', side: 'right', text: 'world' })
  })

  it('throws when a line has no text', () => {
    expect(() => parseScript('left|Mia|')).toThrow('Line 1 is missing message text.')
  })
})
