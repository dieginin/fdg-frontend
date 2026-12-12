import type { Player } from "./player.interface"

export interface Round {
  id: string
  date: Date
  finishedDate?: Date | null
  roundName: string
  holes: Hole[]
  players: PlayerElement[]
}

export interface Hole {
  number: number
  par: number
}

export interface PlayerElement {
  id: string
  scores: Score[]
  player: Player
}

export interface Score {
  holeNumber: number
  score: number
}
