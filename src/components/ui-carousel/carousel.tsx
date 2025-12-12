"use client";

import * as React from "react";
import useEmblaCarousel, { type UseEmblaCarouselType } from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

type CarouselApi = UseEmblaCarouselType[1];
type CarouselOptions = Parameters<typeof useEmblaCarousel>[0];
type CarouselPlugins = Parameters<typeof useEmblaCarousel>[1];

const CarouselContext = React.createContext<{
  api: CarouselApi | undefined;
} | null>(null);

export function useCarousel() {
  const context = React.useContext(CarouselContext);
  if (!context) {
    throw new Error("useCarousel must be used inside <Carousel>");
  }
  return context;
}

export const Carousel = ({
  children,
  className,
  opts,
  plugins,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  opts?: CarouselOptions;
  plugins?: CarouselPlugins;
}) => {
  const [emblaRef, emblaApi] = useEmblaCarousel(opts, plugins);

  return (
    <CarouselContext.Provider value={{ api: emblaApi }}>
      <div className={cn("relative", className)} {...props}>
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex -ml-4">{children}</div>
        </div>
      </div>
    </CarouselContext.Provider>
  );
};

export const CarouselContent = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => {
  return <div className={cn("flex", className)} {...props} />;
};

export const CarouselNext = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLButtonElement>) => {
  const { api } = useCarousel();

  return (
    <button
      className={cn(
        "absolute right-3 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full shadow p-2",
        className
      )}
      onClick={() => api?.scrollNext()}
      {...props}
    >
      <ChevronRight className="h-4 w-4" />
    </button>
  );
};

export const CarouselPrevious = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLButtonElement>) => {
  const { api } = useCarousel();

  return (
    <button
      className={cn(
        "absolute left-3 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full shadow p-2",
        className
      )}
      onClick={() => api?.scrollPrev()}
      {...props}
    >
      <ChevronLeft className="h-4 w-4" />
    </button>
  );
};
