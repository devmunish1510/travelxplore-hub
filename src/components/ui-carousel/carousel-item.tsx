import { cn } from "@/lib/utils";
import * as React from "react";

const CarouselItem = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("pl-4 shrink-0", className)}
    {...props}
  />
));

CarouselItem.displayName = "CarouselItem";

export { CarouselItem };
