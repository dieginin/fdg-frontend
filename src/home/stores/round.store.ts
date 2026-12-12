import { type StateCreator, create } from "zustand"

import type { Round } from "../interfaces/round.interface"
import { RoundActions } from "../actions/rounds.actions"
// import type { SetScoresInfo } from "../interfaces/setScoresInfo.interface"
// import type { UpdateRoundInfo } from "../interfaces/updateRoundInfo.interface"

interface RoundState {
  rounds: Round[]
  currentRounds: Round[]
  finishedRounds: Round[]

  loadRounds: () => void
  // startRound: (round: Round) => void
  // updateRound: (round: Round, updateRoundInfo: UpdateRoundInfo) => void
  // setScores: (round: Round, setScoresInfo: SetScoresInfo) => void
  // finishRound: (roundId: string) => void
  // deleteRound: (roundId: string) => void
}

const storeApi: StateCreator<RoundState> = (set, get) => ({
  rounds: [],
  currentRounds: [],
  finishedRounds: [],

  loadRounds: async () => {
    const rounds = await RoundActions.getAllRounds()
    const currentRounds = rounds.filter(r => !r.finishedDate)
    const finishedRounds = rounds.filter(r => r.finishedDate)
    set({ rounds, currentRounds, finishedRounds })
  },
})

export const useRoundStore = create<RoundState>()(storeApi)
