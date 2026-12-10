import { Banner } from "./ui/Banner"
import { Buttons } from "./ui/Buttons"
import { GamesStatus } from "./ui/GamesStatus"
import { List } from "./ui/List"

export const HomePage = () => {
  return (
    <div className='mx-3'>
      <Banner />
      <Buttons />

      <div className='w-full h-px my-7 bg-linear-to-r from-transparent via-foreground/50 to-transparent' />

      <GamesStatus />
      <List heading='ON THE COURSE' emptyListMsg='No games in progress. Start one when the group is at the first tee' />
      <List heading='PAST GAMES' emptyListMsg='Terminated games will be kept here' />
    </div>
  )
}
