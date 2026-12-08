import { RouterProvider } from "react-router"
import { ThemeListener } from "@/shared/plugins/ThemeListener"
import { appRouter } from "@/router/app.router"

export const FDGApp = () => {
  return (
    <>
      <RouterProvider router={appRouter} />
      <ThemeListener />
    </>
  )
}
