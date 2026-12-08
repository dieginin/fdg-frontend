import { Outlet } from "react-router"

export const HomeLayout = () => {
  return (
    <div className='flex items-center justify-center min-h-svh'>
      <Outlet />
    </div>
  )
}
