"use client";

import React from "react";
import Image from "next/image";
import { Award, Users, Target, Heart } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Heart,
      title: "Client-Centric",
      description:
        "Your dreams and satisfaction are at the heart of everything we do.",
    },
    {
      icon: Target,
      title: "Excellence",
      description:
        "We strive for perfection in every transaction and service we provide.",
    },
    {
      icon: Users,
      title: "Integrity",
      description:
        "Honest, transparent dealings built on trust and long-term relationships.",
    },
    {
      icon: Award,
      title: "Expertise",
      description:
        "25 years of market knowledge and professional guidance you can rely on.",
    },
  ];

  const milestones = [
    { year: "1999", event: "IDYLLIC Founded" },
    { year: "2005", event: "1000th Property Sold" },
    { year: "2012", event: "National Expansion" },
    { year: "2020", event: "$2B in Transactions" },
    { year: "2024", event: "10,000+ Happy Families" },
  ];

  return (
    <section id="about" className="py-12 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-block bg-[#BE7E29]/10 px-3 md:px-4 py-1 md:py-2 rounded-full mb-3 md:mb-4">
            <span className="text-[#BE7E29] text-xs md:text-sm font-semibold uppercase tracking-wider">
              About IDYLLIC
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-gray-900 mb-4 md:mb-6">
            Building Dreams,{" "}
            <span className="text-[#BE7E29]">Creating Legacies</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4">
            For over 25 years, IDYLLIC has been the trusted partner for families
            and investors seeking exceptional real estate experiences. Our
            commitment to excellence and personalized service has made us a
            leader in luxury property markets.
          </p>
        </div>

        {/* Content & Image Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-center mb-16 md:mb-20">
          {/* Content - Order first on mobile */}
          <div className="space-y-6 md:space-y-8 order-2 lg:order-1">
            <div className="space-y-4 md:space-y-6">
              <h3 className="text-2xl md:text-3xl font-light text-gray-900">
                Your Trusted Real Estate Partner Since 1999
              </h3>
              <p className="text-base md:text-lg text-gray-600 leading-relaxed">
                Founded with a vision to transform real estate experiences,
                IDYLLIC has grown from a local boutique agency to a respected
                name in luxury properties. Our journey is built on the success
                stories of thousands of families who found their perfect homes
                through our guidance.
              </p>
              <p className="text-base md:text-lg text-gray-600 leading-relaxed">
                We believe that finding a home is more than just a
                transaction—it&apos;s about discovering a space where memories
                are made, families grow, and dreams come true. This philosophy
                drives our commitment to exceptional service and attention to
                detail.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3 md:gap-6">
              <div className="text-center p-4 md:p-6 bg-[#BE7E29]/10 rounded-xl md:rounded-2xl">
                <div className="text-xl md:text-2xl lg:text-3xl font-bold text-[#BE7E29] mb-1 md:mb-2">
                  25+
                </div>
                <div className="text-xs md:text-sm text-gray-600 font-medium">
                  Years Experience
                </div>
              </div>
              <div className="text-center p-4 md:p-6 bg-[#BE7E29]/10 rounded-xl md:rounded-2xl">
                <div className="text-xl md:text-2xl lg:text-3xl font-bold text-[#BE7E29] mb-1 md:mb-2">
                  10K+
                </div>
                <div className="text-xs md:text-sm text-gray-600 font-medium">
                  Properties Sold
                </div>
              </div>
              <div className="text-center p-4 md:p-6 bg-[#BE7E29]/10 rounded-xl md:rounded-2xl">
                <div className="text-xl md:text-2xl lg:text-3xl font-bold text-[#BE7E29] mb-1 md:mb-2">
                  98%
                </div>
                <div className="text-xs md:text-sm text-gray-600 font-medium">
                  Client Satisfaction
                </div>
              </div>
              <div className="text-center p-4 md:p-6 bg-[#BE7E29]/10 rounded-xl md:rounded-2xl">
                <div className="text-xl md:text-2xl lg:text-3xl font-bold text-[#BE7E29] mb-1 md:mb-2">
                  $2B+
                </div>
                <div className="text-xs md:text-sm text-gray-600 font-medium">
                  Value Transacted
                </div>
              </div>
            </div>
          </div>

          {/* Image - Order first on mobile */}
          <div className="relative order-1 lg:order-2 mb-8 lg:mb-0">
            <div className="aspect-square rounded-xl md:rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2073&q=80"
                alt="IDYLLIC professional team"
                width={600}
                height={600}
                className="object-cover w-full h-full"
              />
            </div>
            {/* Experience Badge */}
            <div className="absolute -bottom-4 -left-4 md:-bottom-6 md:-left-6 bg-[#BE7E29] text-white p-4 md:p-6 rounded-xl md:rounded-2xl shadow-xl md:shadow-2xl">
              <div className="text-center">
                <div className="text-lg md:text-2xl font-bold">25+</div>
                <div className="text-xs md:text-sm font-medium">
                  Years of Excellence
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-16 md:mb-20">
          <div className="text-center mb-8 md:mb-12">
            <h3 className="text-2xl md:text-3xl font-light text-gray-900 mb-3 md:mb-4">
              Our Core Values
            </h3>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
              The principles that guide every decision and interaction at
              IDYLLIC
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="text-center p-6 md:p-8 bg-white rounded-xl md:rounded-2xl border border-gray-100 hover:shadow-lg md:hover:shadow-xl transition-all duration-300 hover:border-blue-200"
                >
                  <div className="bg-[#BE7E29]/10 w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl flex items-center justify-center mx-auto mb-4 md:mb-6">
                    <Icon className="w-6 h-6 md:w-8 md:h-8 text-[#BE7E29]" />
                  </div>
                  <h4 className="text-lg md:text-xl font-semibold text-gray-900 mb-3 md:mb-4">
                    {value.title}
                  </h4>
                  <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Timeline */}
        <div className="bg-gray-50 rounded-2xl md:rounded-3xl p-6 md:p-8 lg:p-12 mb-16 md:mb-20">
          <div className="text-center mb-8 md:mb-12">
            <h3 className="text-2xl md:text-3xl font-light text-gray-900 mb-3 md:mb-4">
              Our Journey
            </h3>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
              Milestones that mark our commitment to excellence and growth
            </p>
          </div>
          <div className="relative">
            {/* Timeline line - Hidden on mobile, visible on md and up */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-[#BE7E29]/10"></div>

            <div className="space-y-8 md:space-y-12">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`flex flex-col md:flex-row items-center ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Content - Full width on mobile, half on desktop */}
                  <div
                    className={`w-full md:w-1/2 ${
                      index % 2 === 0
                        ? "md:pr-6 lg:pr-12 md:text-right"
                        : "md:pl-6 lg:pl-12"
                    } mb-4 md:mb-0`}
                  >
                    <div className="bg-white p-4 md:p-6 rounded-xl md:rounded-2xl shadow-lg border border-gray-100">
                      <div className="text-xl md:text-2xl font-bold text-[#BE7E29] mb-1 md:mb-2">
                        {milestone.year}
                      </div>
                      <div className="text-base md:text-lg text-gray-700 font-medium">
                        {milestone.event}
                      </div>
                    </div>
                  </div>

                  {/* Timeline dot - Hidden on mobile, visible on md and up */}
                  <div className="hidden md:flex w-6 h-6 md:w-8 md:h-8 bg-[#BE7E29] rounded-full border-4 border-white z-10 flex-shrink-0"></div>

                  {/* Spacer for desktop */}
                  <div className="hidden md:block w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-[#BE7E29] rounded-2xl md:rounded-3xl p-6 md:p-8 lg:p-12 text-white">
          <h3 className="text-2xl md:text-3xl lg:text-4xl font-light mb-4 md:mb-6">
            Ready to Find Your Dream Home?
          </h3>
          <p className="text-lg md:text-xl text-blue-100 mb-6 md:mb-8 max-w-2xl mx-auto px-4">
            Join thousands of satisfied clients who have trusted IDYLLIC with
            their real estate journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
            <button className="bg-white text-[#BE7E29] px-6 md:px-8 py-3 md:py-4 rounded-lg md:rounded-xl hover:bg-gray-100 transition-colors duration-200 font-semibold text-sm md:text-base">
              Contact Our Team
            </button>
            <button className="border-2 border-white text-white px-6 md:px-8 py-3 md:py-4 rounded-lg md:rounded-xl hover:bg-white hover:text-[#BE7E29] transition-colors duration-200 font-semibold text-sm md:text-base">
              View Properties
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
