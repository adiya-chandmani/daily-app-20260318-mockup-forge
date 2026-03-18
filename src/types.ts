export type ThemeId = 'chat' | 'tweet' | 'assistant'

export type BubbleSide = 'left' | 'right'

export interface ScriptMessage {
  id: string
  author: string
  side: BubbleSide
  text: string
  timestamp?: string
}
