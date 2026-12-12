import { StatusCard } from "./StatusCard"
import { useRoundStore } from "@/home/stores/round.store"

export const GamesStatus = () => {
  const rounds = useRoundStore(s => s.rounds)
  const currentRounds = useRoundStore(s => s.currentRounds)

  return (
    <div className='flex justify-around'>
      <StatusCard legend='IN PLAY' value={currentRounds.length} />
      <StatusCard legend='ROUNDS' value={rounds.length} />
      <StatusCard legend='PLAYERS' value={3} />
    </div>
  )
}
