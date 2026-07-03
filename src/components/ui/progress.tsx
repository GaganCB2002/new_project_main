"use client"

import * as ProgressPrimitive from "@radix-ui/react-progress"
import { cn } from "@/lib/utils"

interface CustomProgressProps extends React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root> {
  indicatorClassName?: string;
}

function Progress({
  className,
  value,
  indicatorClassName,
  ...props
}: CustomProgressProps) {
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      className={cn(
        "relative h-2 w-full overflow-hidden rounded-full bg-primary/20",
        className
      )}
      {...props}
    >
      <ProgressPrimitive.Indicator 
        className={cn("size-full rounded-full bg-primary transition-all flex-1 h-full", indicatorClassName)}
        style={{ transform: `translateX(-${100 - (value || 0)}%)` }} 
      />
    </ProgressPrimitive.Root>
  )
}

export { Progress }
