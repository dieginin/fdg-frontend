import { createBrowserRouter, Navigate, type RouteObject } from "react-router"
import { lazy } from "react"

const GameLayout = lazy(() => import("@/game/layouts/GameLayout").then(module => ({ default: module.GameLayout })))
const GamePage = lazy(() => import("@/game/pages/game/GamePage").then(module => ({ default: module.GamePage })))
const ResultsPage = lazy(() => import("@/game/pages/results/ResultsPage").then(module => ({ default: module.ResultsPage })))

const HomeLayout = lazy(() => import("@/home/layouts/HomeLayout").then(module => ({ default: module.HomeLayout })))
const HomePage = lazy(() => import("@/home/pages/home/HomePage").then(module => ({ default: module.HomePage })))
const StartRoundPage = lazy(() => import("@/home/pages/start_round/StartRoundPage").then(module => ({ default: module.StartRoundPage })))
const StatsPage = lazy(() => import("@/home/pages/stats/StatsPage").then(module => ({ default: module.StatsPage })))

const homeRoutes: RouteObject = {
  path: "/",
  element: <HomeLayout />,
  children: [
    { index: true, element: <HomePage /> },
    { path: "start-round", element: <StartRoundPage /> },
    { path: "stats", element: <StatsPage /> },
  ],
}

const gameRoutes: RouteObject = {
  path: "/game",
  element: <GameLayout />,
  children: [
    { index: true, element: <GamePage /> },
    { path: "results", element: <ResultsPage /> },
  ],
}

const notFoundRoute: RouteObject = {
  path: "*",
  element: <Navigate to='/' />,
}

export const appRouter = createBrowserRouter([homeRoutes, gameRoutes, notFoundRoute])
