import { Button } from "@/shared/components/ui/button"
import { ThemeListener } from "@/shared/plugins/ThemeListener"

export const FDGApp = () => {
  return (
    <>
      <div className='flex items-center justify-center min-h-svh'>
        <Button>Farm Disc Golf</Button>
      </div>
      <ThemeListener />
    </>
  )
}
