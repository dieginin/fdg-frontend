import { ChartColumn, Plus } from "lucide-react"

import { Button } from "@/shared/components/ui/button"
import { useNavigate } from "react-router"

export const Buttons = () => {
  const navigate = useNavigate()

  return (
    <div className='grid gap-3 my-6'>
      <Button variant='outline' className='text-lg' onClick={() => navigate("/stats")}>
        <ChartColumn /> Stats
      </Button>

      <Button size='lg' className='text-lg' onClick={() => navigate("/start-round")}>
        <Plus /> START A ROUND
      </Button>
    </div>
  )
}
