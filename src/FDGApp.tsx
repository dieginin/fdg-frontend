import { RouterProvider } from "react-router"
import { ThemeListener } from "@/shared/plugins/ThemeListener"
import { appRouter } from "@/router/app.router"
import { useEffect } from "react"
import { useRoundStore } from "./home/stores/round.store"

export const FDGApp = () => {
  const loadRounds = useRoundStore(s => s.loadRounds)

  useEffect(() => {
    loadRounds()
  })

  return (
    <>
      <RouterProvider router={appRouter} />
      <ThemeListener />
    </>
  )
}
