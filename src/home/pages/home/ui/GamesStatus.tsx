import { StatusCard } from "./StatusCard"

export const GamesStatus = () => {
  return (
    <div className='flex justify-around'>
      <StatusCard legend='IN PLAY' value={0} />
      <StatusCard legend='ROUNDS' value={1} />
      <StatusCard legend='PLAYERS' value={3} />
    </div>
  )
}
