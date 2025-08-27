
import Image from 'next/image'
import React from 'react'

export default function WhyWe() {
  const item = [
    { id: 1, titel: "Timely Delivery", img: "/assets/icons/check.svg" },
    { id: 2, titel: "100% Guarantee", img: "/assets/icons/Group 38729.svg" },
    { id: 3, titel: "Best Equipment", img: "/assets/icons/deliveryt.svg" },
    { id: 4, titel: "24/7 Support", img: "/assets/icons/group.svg" },
    { id: 5, titel: "Trusted Service", img: "/assets/icons/person.svg" },
    { id: 6, titel: "Expert Team", img: "/assets/icons/Wrench.svg" }
  ];

  return (
    <div className="my-20">
        {/* Heading */}
        <div className="space-y-4 text-center my-10 px-4">
          <h3 className="text-[#ff3811] font-semibold text-lg">Core Features</h3>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold">Why Choose Us</h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base">
            We stand out in the automotive service industry by combining
            advanced technology, skilled professionals, and customer-first
            service. Our commitment is to deliver high-quality results, on time,
            every time—so you can get back on the road with confidence.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 sm:gap-8">
          {item.map((i) => (
            <div
              key={i.id}
              className="border flex flex-col items-center justify-center gap-3 border-gray-300 rounded-lg p-4 text-center font-medium hover:shadow-md transition"
            >
              <Image
                src={i.img}
                width={40}
                height={40}
                alt={i.titel}
                className="mx-auto"
              />
              <span className="text-sm sm:text-base">{i.titel}</span>
            </div>
          ))}
        </div>
    </div>
  );
}
