"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Search,
  Home,
  Shield,
  Star,
  MapPin,
  Building2,
  BadgeDollarSign,
} from "lucide-react";

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const slides = [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      title: "Discover Your Perfect Home",
      subtitle: "Luxury Living Awaits",
      description:
        "EstatePro has been connecting families with their dream homes for over 25 years. Let us guide you home.",
      stats: "10,000+ Happy Families",
    },
    {
      id: 2,
      image:
        "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2068&q=80",
      title: "Prime Urban Locations",
      subtitle: "City Center Excellence",
      description:
        "Strategic locations with premium amenities. Experience the best of urban living with our curated properties.",
      stats: "50+ Prime Locations",
    },
    {
      id: 3,
      image:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2053&q=80",
      title: "Luxury Villa Collection",
      subtitle: "Uncompromised Elegance",
      description:
        "Exclusive villas featuring exceptional architecture and premium finishes for the discerning homeowner.",
      stats: "Award-Winning Designs",
    },
    {
      id: 4,
      image:
        "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      title: "Modern Apartments",
      subtitle: "Smart City Living",
      description:
        "Contemporary apartments designed for modern lifestyles, featuring smart home technology and luxury amenities.",
      stats: "98% Client Satisfaction",
    },
  ];

  const nextSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    setTimeout(() => setIsTransitioning(false), 1000);
  };

  const prevSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
    setTimeout(() => setIsTransitioning(false), 1000);
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 6000);
    return () => clearInterval(interval);
  }, []);

  const stats = [
    { number: "25+", label: "Years Excellence", icon: Building2 },
    { number: "10K+", label: "Properties Sold", icon: Home },
    { number: "98%", label: "Client Satisfaction", icon: Star },
    { number: "$2B+", label: "Value Transacted", icon: BadgeDollarSign },
  ];

  const features = [
    {
      icon: Shield,
      title: "Trusted Advisors",
      description: "25 years of market expertise and trusted guidance",
    },
    {
      icon: MapPin,
      title: "Prime Locations",
      description: "Exclusive access to premium properties in best locations",
    },
    {
      icon: Star,
      title: "Award Winning",
      description: "Recognized for excellence in real estate services",
    },
  ];

  return (
    <section className="relative h-screen overflow-hidden">
      {/* Carousel */}
      <div className="relative h-full w-full">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            {/* Background Image with Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/20 z-10" />
            <img
              src={slide.image}
              alt={slide.title}
              // style={{ objectFit: "cover", width: "100%", height: "100%" }}
              className="object-cover"
              loading="lazy"
            />

            {/* Content */}
            <div className="relative z-20 flex items-center justify-center h-full w-full">
              <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
                {/* Text Content */}
                <div className="text-white space-y-6">
                  <div className="space-y-4">
                    <div className="inline-block bg-[#BE7E29]/90 backdrop-blur-sm px-4 py-2 rounded-full">
                      <p className="text-blue-100 text-sm font-medium">
                        {slide.stats}
                      </p>
                    </div>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-light leading-tight tracking-tight">
                      {slide.title}
                    </h1>
                    <p className="text-xl md:text-2xl lg:text-3xl text-blue-100 font-light">
                      {slide.subtitle}
                    </p>
                    <p className="text-lg md:text-xl text-gray-200 leading-relaxed max-w-2xl">
                      {slide.description}
                    </p>
                  </div>

                  {/* Search Bar */}
                  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                    <div className="space-y-4">
                      <div className="flex flex-col sm:flex-row gap-3">
                        <div className="flex-1">
                          <input
                            type="text"
                            placeholder="Enter location, property type, or keyword..."
                            className="w-full px-4 md:px-6 py-3 md:py-4 text-gray-800 rounded-xl border-none focus:ring-2 focus:ring-blue-600 outline-none text-base md:text-lg"
                          />
                        </div>
                        <button className="bg-[#BE7E29] text-white px-6 md:px-8 py-3 md:py-4 rounded-xl hover:bg-blue-900 transition-all duration-300 font-semibold flex items-center justify-center gap-2 md:gap-3 min-w-[140px] md:min-w-[160px]">
                          <Search className="w-4 h-4 md:w-5 md:h-5" />
                          Search
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-2 md:gap-4 text-xs md:text-sm text-blue-100">
                        <span className="bg-white/10 px-2 md:px-3 py-1 rounded-full">
                          Apartments
                        </span>
                        <span className="bg-white/10 px-2 md:px-3 py-1 rounded-full">
                          Villas
                        </span>
                        <span className="bg-white/10 px-2 md:px-3 py-1 rounded-full">
                          Commercial
                        </span>
                        <span className="bg-white/10 px-2 md:px-3 py-1 rounded-full">
                          Luxury Homes
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Stats Card */}
                <div className="hidden lg:block">
                  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 md:p-8 border border-white/20">
                    <h3 className="text-xl md:text-2xl font-light text-white mb-4 md:mb-6">
                      Why EstatePro Stands Out
                    </h3>
                    <div className="space-y-3 md:space-y-4">
                      {features.map((feature, index) => {
                        const Icon = feature.icon;
                        return (
                          <div
                            key={index}
                            className="flex items-start gap-3 md:gap-4 p-2 md:p-3 rounded-xl hover:bg-white/5 transition-all duration-300"
                          >
                            <div className="bg-[#BE7E29]/80 p-2 md:p-3 rounded-lg flex-shrink-0">
                              <Icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
                            </div>
                            <div>
                              <h4 className="font-semibold text-white text-base md:text-lg">
                                {feature.title}
                              </h4>
                              <p className="text-blue-100 mt-1 text-sm md:text-base">
                                {feature.description}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Carousel Controls */}
      <button
        title="button"
        onClick={prevSlide}
        className="absolute left-4 md:left-6 top-1/2 transform -translate-y-1/2 z-30 bg-white/10 hover:bg-white/20 text-white p-3 md:p-4 rounded-full backdrop-blur-sm transition-all duration-300 border border-white/20 hover:scale-110"
        disabled={isTransitioning}
      >
        <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
      </button>
      <button
        title="button"
        onClick={nextSlide}
        className="absolute right-4 md:right-6 top-1/2 transform -translate-y-1/2 z-30 bg-white/10 hover:bg-white/20 text-white p-3 md:p-4 rounded-full backdrop-blur-sm transition-all duration-300 border border-white/20 hover:scale-110"
        disabled={isTransitioning}
      >
        <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
      </button>

      {/* Carousel Indicators */}
      <div className="absolute bottom-24 md:bottom-32 left-1/2 transform -translate-x-1/2 z-30 flex gap-2 md:gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              if (!isTransitioning) setCurrentSlide(index);
            }}
            className={`w-3 h-1 md:w-4 md:h-1 rounded-full transition-all duration-500 ${
              index === currentSlide
                ? "bg-white w-8 md:w-12"
                : "bg-white/40 hover:bg-white/60"
            }`}
            disabled={isTransitioning}
          />
        ))}
      </div>

      {/* Bottom Stats Bar */}
      <div className="absolute bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-sm border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 md:py-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="flex items-center gap-2 md:gap-4">
                  <div className="bg-[#BE7E29] p-2 md:p-3 rounded-lg flex-shrink-0">
                    <Icon className="w-4 h-4 md:w-6 md:h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-lg md:text-2xl font-bold text-gold">
                      {stat.number}
                    </div>
                    <div className="text-gray-600 font-medium text-xs md:text-sm">
                      {stat.label}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-36 md:bottom-48 left-1/2 transform -translate-x-1/2 z-30 hidden lg:block">
        <div className="flex flex-col items-center text-white/80">
          <span className="text-xs md:text-sm mb-2 md:mb-3 tracking-wider">
            EXPLORE OUR PORTFOLIO
          </span>
          <div className="w-px h-12 md:h-16 bg-white/40">
            <div className="w-px h-6 md:h-8 bg-white animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
