import "@/index.css"

import { FDGApp } from "@/FDGApp.tsx"
import { StrictMode } from "react"
import { createRoot } from "react-dom/client"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <FDGApp />
  </StrictMode>,
)
