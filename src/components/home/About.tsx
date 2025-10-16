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
    { year: "1999", event: "EstatePro Founded" },
    { year: "2005", event: "1000th Property Sold" },
    { year: "2012", event: "National Expansion" },
    { year: "2020", event: "$2B in Transactions" },
    { year: "2024", event: "10,000+ Happy Families" },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-blue-100 px-4 py-2 rounded-full mb-4">
            <span className="text-blue-800 text-sm font-semibold uppercase tracking-wider">
              About EstatePro
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-6">
            Building Dreams,{" "}
            <span className="text-blue-800">Creating Legacies</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            For over 25 years, EstatePro has been the trusted partner for
            families and investors seeking exceptional real estate experiences.
            Our commitment to excellence and personalized service has made us a
            leader in luxury property markets.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h3 className="text-3xl font-light text-gray-900">
                Your Trusted Real Estate Partner Since 1999
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                Founded with a vision to transform real estate experiences,
                EstatePro has grown from a local boutique agency to a respected
                name in luxury properties. Our journey is built on the success
                stories of thousands of families who found their perfect homes
                through our guidance.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                We believe that finding a home is more than just a
                transaction—it&apos;s about discovering a space where memories
                are made, families grow, and dreams come true. This philosophy
                drives our commitment to exceptional service and attention to
                detail.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center p-6 bg-blue-50 rounded-2xl">
                <div className="text-3xl font-bold text-blue-800 mb-2">25+</div>
                <div className="text-gray-600 font-medium">
                  Years Experience
                </div>
              </div>
              <div className="text-center p-6 bg-blue-50 rounded-2xl">
                <div className="text-3xl font-bold text-blue-800 mb-2">
                  10K+
                </div>
                <div className="text-gray-600 font-medium">Properties Sold</div>
              </div>
              <div className="text-center p-6 bg-blue-50 rounded-2xl">
                <div className="text-3xl font-bold text-blue-800 mb-2">98%</div>
                <div className="text-gray-600 font-medium">
                  Client Satisfaction
                </div>
              </div>
              <div className="text-center p-6 bg-blue-50 rounded-2xl">
                <div className="text-3xl font-bold text-blue-800 mb-2">
                  $2B+
                </div>
                <div className="text-gray-600 font-medium">
                  Value Transacted
                </div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2073&q=80"
                alt="EstatePro professional team"
                className="object-cover"
              />
            </div>
            {/* Experience Badge */}
            <div className="absolute -bottom-6 -left-6 bg-blue-800 text-white p-6 rounded-2xl shadow-2xl">
              <div className="text-center">
                <div className="text-2xl font-bold">25+</div>
                <div className="text-sm font-medium">Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-light text-gray-900 mb-4">
              Our Core Values
            </h3>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide every decision and interaction at
              EstatePro
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="text-center p-8 bg-white rounded-2xl border border-gray-100 hover:shadow-xl transition-all duration-300 hover:border-blue-200"
                >
                  <div className="bg-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <Icon className="w-8 h-8 text-blue-800" />
                  </div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-4">
                    {value.title}
                  </h4>
                  <p className="text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Timeline */}
        <div className="bg-gray-50 rounded-3xl p-12">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-light text-gray-900 mb-4">
              Our Journey
            </h3>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Milestones that mark our commitment to excellence and growth
            </p>
          </div>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-blue-200"></div>

            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`flex items-center ${
                    index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                  }`}
                >
                  <div
                    className={`w-1/2 ${
                      index % 2 === 0 ? "pr-12 text-right" : "pl-12"
                    }`}
                  >
                    <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
                      <div className="text-2xl font-bold text-blue-800 mb-2">
                        {milestone.year}
                      </div>
                      <div className="text-lg text-gray-700 font-medium">
                        {milestone.event}
                      </div>
                    </div>
                  </div>
                  <div className="w-8 h-8 bg-blue-800 rounded-full border-4 border-white z-10"></div>
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-20 bg-blue-800 rounded-3xl p-12 text-white">
          <h3 className="text-3xl md:text-4xl font-light mb-6">
            Ready to Find Your Dream Home?
          </h3>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied clients who have trusted EstatePro with
            their real estate journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-800 px-8 py-4 rounded-xl hover:bg-gray-100 transition-colors duration-200 font-semibold">
              Contact Our Team
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-xl hover:bg-white hover:text-blue-800 transition-colors duration-200 font-semibold">
              View Properties
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
