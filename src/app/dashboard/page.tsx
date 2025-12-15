"use client";

import { useEffect, useState } from "react";
import "../../styles/home.css";

// shadcn/ui components
import {
  Carousel,
  CarouselContent,
  CarouselNext,
  CarouselPrevious
} from "../../components/ui-carousel/carousel";

import { CarouselItem } from "../../components/ui-carousel/carousel-item"

// Types
interface Destination {
  name: string;
  subtitle: string;
  price: string;
  image: string;
}

export default function Dashboard() {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  // Fetch destination data from backend
  useEffect(() => {
    async function fetchDestinations() {
      try {
        const res = await fetch("http://localhost:8100/api/dashboard/destinations");
        const data = await res.json();

        if (data.success) {
          setDestinations(data.destinations);
        }
      } catch (error) {
        console.error("Failed to load destinations:", error);
      }
    }

    fetchDestinations();
  }, []);

  return (
    <>
      {/* HERO SECTION */}
      <section className="dashboard-hero">
        <div className="dashboard-hero-overlay"></div>
        <div className="dashboard-hero-content">
          <h1 className="dashboard-hero-title">Travel With Me</h1>
          <p className="dashboard-hero-subtitle">Explore the world with me</p>
        </div>
      </section>

      {/* PACKAGES SECTION */}
      <section className="packages-section">
        <h2 className="packages-title">Top Travel Packages</h2>
        <p className="packages-subtitle">Discover the best destinations curated for you</p>

        {/* CAROUSEL */}
        <Carousel className="w-full max-w-[95%] mx-auto py-6">
          <CarouselContent>
            {destinations.map((item, index) => (
              <CarouselItem
                key={index}
                className="basis-10/12 sm:basis-1/2 md:basis-1/3 lg:basis-1/4 px-2"
              >
                <div className="package-card">
                  <img src={item.image} alt={item.name} className="package-image" />

                  <h3 className="package-name">{item.name}</h3>
                  <p className="package-subtitle">{item.subtitle}</p>

                  <p className="package-price">Starting at {item.price}</p>

                  <button className="package-btn">Know More</button>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          {/* ARROWS */}
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </section>
    </>
  );
}
