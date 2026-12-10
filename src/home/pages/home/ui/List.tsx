import { Heading } from "@/shared/components/common/Heading"

interface ListProps {
  heading: string
  emptyListMsg: string
}

export const List = ({ heading, emptyListMsg }: ListProps) => {
  return (
    <div className='grid gap-2 my-6'>
      <Heading variant='subtitle' weight='bold'>
        {heading}
      </Heading>
      <div className='font-light text-center text-muted-foreground'>{emptyListMsg}</div>
      {/* <div>(LIVE) Round at the farm | Mon, Dec 7, 6:28 PM · 1 player · 0/9 holes · Free play</div> */}
      {/* <div>Round at the farm | Mon, Dec 7, 6:28 PM · 1 player · 0/9 holes · Free play | (trophy) Winner: /P1 (E) </div> */}
    </div>
  )
}
