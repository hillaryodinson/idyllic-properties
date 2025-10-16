import React from "react";
import Image from "next/image";
import {
  Home,
  Building2,
  TrendingUp,
  Users,
  Shield,
  BarChart3,
  Target,
  Award,
  Clock,
  Heart,
} from "lucide-react";

const Services = () => {
  const mainServices = [
    {
      icon: Home,
      title: "Property Buying",
      description:
        "Find your perfect home with our expert guidance and exclusive property access.",
      features: [
        "Personalized property matching",
        "Market analysis & valuation",
        "Negotiation expertise",
        "End-to-end transaction management",
      ],
      image:
        "https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2073&q=80",
    },
    {
      icon: Building2,
      title: "Property Selling",
      description:
        "Maximize your property's value with our strategic marketing and sales approach.",
      features: [
        "Professional valuation & pricing",
        "Premium marketing campaigns",
        "Qualified buyer screening",
        "Competitive bidding management",
      ],
      image:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2073&q=80",
    },
    {
      icon: TrendingUp,
      title: "Investment Advisory",
      description:
        "Strategic investment guidance to build and optimize your real estate portfolio.",
      features: [
        "Market trend analysis",
        "Investment property sourcing",
        "ROI optimization",
        "Portfolio management",
      ],
      image:
        "https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    },
    {
      icon: Users,
      title: "Luxury Real Estate",
      description:
        "Exclusive access to premium properties and discreet, personalized service.",
      features: [
        "Luxury property portfolio",
        "Discrete client representation",
        "Premium market insights",
        "White-glove service",
      ],
      image:
        "https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    },
  ];

  const specializedServices = [
    {
      icon: BarChart3,
      title: "Market Analysis",
      description:
        "Comprehensive market research and property valuation services.",
    },
    {
      icon: Shield,
      title: "Legal Advisory",
      description:
        "Expert legal guidance through every step of your real estate transaction.",
    },
    {
      icon: Target,
      title: "Property Management",
      description:
        "Complete property management solutions for investors and homeowners.",
    },
    {
      icon: Award,
      title: "Luxury Staging",
      description:
        "Professional staging services to maximize property appeal and value.",
    },
  ];

  const processSteps = [
    {
      step: "01",
      title: "Consultation",
      description:
        "Understanding your needs, preferences, and financial objectives.",
      icon: Users,
    },
    {
      step: "02",
      title: "Property Search",
      description:
        "Curated selection of properties matching your exact requirements.",
      icon: Search,
    },
    {
      step: "03",
      title: "Viewing & Analysis",
      description: "Professional property viewing and comprehensive analysis.",
      icon: Home,
    },
    {
      step: "04",
      title: "Transaction",
      description: "Seamless negotiation, documentation, and closing process.",
      icon: Award,
    },
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-blue-100 px-4 py-2 rounded-full mb-4">
            <span className="text-blue-800 text-sm font-semibold uppercase tracking-wider">
              Our Services
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-6">
            Comprehensive Real Estate{" "}
            <span className="text-blue-800">Solutions</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From finding your dream home to maximizing your investment returns,
            EstatePro offers end-to-end real estate services backed by 25 years
            of expertise.
          </p>
        </div>

        {/* Main Services */}
        <div className="space-y-20 mb-20">
          {mainServices.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:grid-flow-row-dense" : ""
                }`}
              >
                {/* Content */}
                <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="bg-blue-100 p-3 rounded-2xl">
                      <Icon className="w-8 h-8 text-blue-800" />
                    </div>
                    <h3 className="text-3xl font-light text-gray-900">
                      {service.title}
                    </h3>
                  </div>
                  <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                    {service.description}
                  </p>
                  <div className="space-y-4">
                    {service.features.map((feature, featureIndex) => (
                      <div
                        key={featureIndex}
                        className="flex items-center gap-3"
                      >
                        <div className="w-2 h-2 bg-blue-800 rounded-full"></div>
                        <span className="text-gray-700 font-medium">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                  <button className="mt-8 bg-blue-800 text-white px-8 py-4 rounded-xl hover:bg-blue-900 transition-colors duration-200 font-semibold">
                    Learn More
                  </button>
                </div>

                {/* Image */}
                <div className={index % 2 === 1 ? "lg:col-start-1" : ""}>
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover"
                    />
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Specialized Services */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-light text-gray-900 mb-4">
              Specialized Services
            </h3>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Additional expertise to support all your real estate needs
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {specializedServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="bg-gray-50 rounded-2xl p-8 text-center hover:shadow-xl transition-all duration-300 hover:border-blue-200 border border-transparent"
                >
                  <div className="bg-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <Icon className="w-8 h-8 text-blue-800" />
                  </div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-4">
                    {service.title}
                  </h4>
                  <p className="text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Process Section */}
        <div className="bg-gray-50 rounded-3xl p-12 mb-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-light text-gray-900 mb-4">
              Our Process
            </h3>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A structured approach to ensure your real estate journey is smooth
              and successful
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="text-center">
                  <div className="relative mb-6">
                    <div className="w-20 h-20 bg-blue-800 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">
                      {step.step}
                    </div>
                  </div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-3">
                    {step.title}
                  </h4>
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-blue-800 rounded-3xl p-12 text-white">
          <h3 className="text-3xl md:text-4xl font-light mb-6">
            Ready to Start Your Journey?
          </h3>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Let our experienced team guide you through every step of your real
            estate transaction.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-800 px-8 py-4 rounded-xl hover:bg-gray-100 transition-colors duration-200 font-semibold">
              Book Consultation
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-xl hover:bg-white hover:text-blue-800 transition-colors duration-200 font-semibold">
              View All Services
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

// Add the missing Search icon component
const Search = ({ className }: { className?: string }) => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
    />
  </svg>
);

export default Services;
