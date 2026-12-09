import { type VariantProps, cva } from "class-variance-authority"

import type { PropsWithChildren } from "react"
import { cn } from "cn"

const headingVariants = cva("font-heading text-primary tracking-tight", {
  variants: {
    variant: {
      title: "text-4xl mb-4",
      subtitle: "text-3xl mb-2",
    },
    weight: {
      extrabold: "font-extrabold",
      bold: "font-bold",
    },
  },
  defaultVariants: {
    variant: "title",
    weight: "extrabold",
  },
})

export const Heading = ({ variant = "title", weight = "extrabold", ...props }: PropsWithChildren & VariantProps<typeof headingVariants>) => {
  return <h1 className={cn(headingVariants({ variant, weight }))} {...props} />
}
