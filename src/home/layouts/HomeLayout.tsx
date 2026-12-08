import { Outlet } from "react-router"
import { ThemeButton } from "../components/ThemeButton"

export const HomeLayout = () => {
  return (
    <div className='flex items-center justify-center min-h-svh'>
      <div className='fixed top-5 right-3'>
        <ThemeButton />
      </div>

      <Outlet />
    </div>
  )
}
