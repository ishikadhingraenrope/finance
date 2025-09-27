
import React from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";

export default function HomeCarousel() {
  const slides = [
    {
      id: 1,
      img: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2", // replace with your images
      alt: "Slide 1",
    },
    {
      id: 2,
      img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
      alt: "Slide 2",
    },
    {
      id: 3,
      img: "https://images.unsplash.com/photo-1508921912186-1d1a45ebb3c1",
      alt: "Slide 3",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-30">
      <div className="text-center mb-8">
    <h1 className="text-4xl font-bold">It's more than money.</h1>
    <p className="text-2xl mt-2">It's JioFinance.</p>
  </div>
      <Carousel
        autoPlay
        infiniteLoop
        interval={3000}
        showThumbs={false}
        showStatus={false}
        emulateTouch
        swipeable
      >
        {slides.map((slide) => (
          <div key={slide.id} className="px-2">
            <img
              src={slide.img}
              alt={slide.alt}
              className="rounded-3xl shadow-lg object-cover w-full h-[400px]"
            />
          </div>
        ))}
      </Carousel>
    </div>
  );
}

