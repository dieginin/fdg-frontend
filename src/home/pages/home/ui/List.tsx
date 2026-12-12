import { ChevronRight, Trophy } from "lucide-react"

import { Heading } from "@/shared/components/common/Heading"
import { useRoundStore } from "@/home/stores/round.store"

type ListType = "currentRounds" | "finishedRounds"

const emptyMessages: Record<ListType, string> = {
  currentRounds: "No games in progress. Start one when the group is at the first tee",
  finishedRounds: "Terminated games will be kept here",
}

interface ListProps {
  heading: string
  listType: ListType
}
export const List = ({ heading, listType }: ListProps) => {
  const rounds = useRoundStore(s => s[listType])

  return (
    <div className='grid gap-2 my-6'>
      <Heading variant='subtitle' weight='bold'>
        {heading}
      </Heading>

      {rounds.length ? (
        rounds.map(r => {
          const date = "Mon, Dec 7, 6:28 PM"
          const players = `${r.players.length} player${r.players.length > 1 ? "s" : ""}`
          const holes = `${listType === "currentRounds" ? `${Math.min(...r.players.map(p => p.scores.length))}/` : ""}${r.holes.length} hole${r.holes.length > 1 ? "s" : ""}`
          const winner = r.players.reduce<{ name: string; score: number } | null>((best, playerRound) => {
            if (!playerRound.scores.length) return best

            const score = playerRound.scores.reduce((total, holeScore) => {
              const holePar = r.holes.find(hole => hole.number === holeScore.holeNumber)?.par ?? 0
              return total + holeScore.score - holePar
            }, 0)

            return !best || score < best.score ? { name: playerRound.player.fullName, score } : best
          }, null)
          const winnerScore = winner && (winner.score === 0 ? "E" : winner.score > 0 ? `+${winner.score}` : `${winner.score}`)

          return (
            <div key={r.id} className='flex justify-between items-center px-5 py-2.5 border border-border rounded-4xl'>
              <div>
                <p className='font-heading font-bold tracking-widest'>
                  {listType === "currentRounds" && (
                    <small className='bg-green-700 rounded-4xl py-1 px-2 items-center tracking-wide font-normal text-white/80 mr-1'>LIVE</small>
                  )}
                  {r.roundName}
                </p>
                <small className='font-extralight'>
                  {date} · {players} · {holes} · Free play
                </small>

                {listType === "finishedRounds" && (
                  <p className='flex items-center text-sm font-light tracking-wide'>
                    <Trophy className='size-3.5 mr-1.5 text-amber-500' />
                    Winner: {winner && `${winner.name} (${winnerScore})`}
                  </p>
                )}
              </div>

              <ChevronRight />
            </div>
          )
        })
      ) : (
        <div className='text-center font-light text-muted-foreground'>{emptyMessages[listType]}</div>
      )}
    </div>
  )
}
