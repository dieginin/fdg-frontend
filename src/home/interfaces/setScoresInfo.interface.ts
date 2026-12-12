import type { Player } from "./player.interface"

export interface SetScoresInfo {
  playerScores: PlayerScores[]
}

interface PlayerScores {
  player: Player
  scores: HoleScores[]
}

interface HoleScores {
  holeNumber: number
  score: number
}
