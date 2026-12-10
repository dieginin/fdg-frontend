interface StatusCardProps {
  legend: string
  value: number
}

export const StatusCard = ({ legend, value }: StatusCardProps) => {
  return (
    <div className='w-32 py-4 text-center border border-border rounded-4xl'>
      <p className='text-2xl font-extrabold font-heading'>{value}</p>
      <p className='text-xs tracking-widest font-extralight'>{legend.toUpperCase()}</p>
    </div>
  )
}
