import type { Hole } from "./round.interface"
import type { Player } from "./player.interface"

export interface UpdateRoundInfo {
  roundName?: string
  players?: Player[]
  holes?: Hole[]
}
