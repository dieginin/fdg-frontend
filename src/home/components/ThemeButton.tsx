import { type LucideIcon, Monitor, Moon, Sun } from "lucide-react"
import { type Theme, useThemeStore } from "@/shared/stores/theme.store"

import { Button } from "@/shared/components/ui/button"

interface ThemeOption {
  value: Theme
  text: string
  icon: LucideIcon
}

const themeOptions: ThemeOption[] = [
  {
    value: "system",
    text: "System",
    icon: Monitor,
  },
  {
    value: "light",
    text: "Light",
    icon: Sun,
  },
  {
    value: "dark",
    text: "Dark",
    icon: Moon,
  },
]

export const ThemeButton = () => {
  const theme = useThemeStore(s => s.theme)
  const setTheme = useThemeStore(s => s.setTheme)

  const currentIndex = themeOptions.findIndex(option => option.value === theme)
  const nextIndex = (currentIndex + 1) % themeOptions.length

  const orderedOptions = [...themeOptions.slice(nextIndex), ...themeOptions.slice(0, nextIndex)]
  const option = themeOptions[currentIndex]

  return (
    <Button variant='outline' onClick={() => setTheme(orderedOptions[0].value)}>
      <option.icon /> {option.text}
    </Button>
  )
}
