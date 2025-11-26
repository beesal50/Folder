import React from "react";
import { pricingOptions } from "../constants";
import { CircleCheck } from "lucide-react";

const Pricing = () => {
  return (
    <section id="pricing" className="w-[90%] mx-auto">
      <h1 className="text-center mt-10 lg:mt-20 text-5xl text-orange-400">
        Pricing
      </h1>
      <div className="flex flex-col md:flex-row lg:flex-row gap-10 justify-center mt-10 md:px-26 sm:px-12 ">
        {pricingOptions.map((item, index) => (
          <div
            key={index}
            className="border sm:w-full p-10 rounded-xl flex flex-col hover:scale-90 cursor-pointer transition 200s"
          >
            <div className="flex flex-col h-full">
              <h3 className="text-xl">
                {item.title}
                {item.title === "Pro" && (
                  <span className="bg-gradient-to-r from-orange-500 to-red-800 text-transparent bg-clip-text">
                    (Most Popular)
                  </span>
                )}
              </h3>

              <h2 className="mt-2 mb-2">
                <span className="text-3xl">{item.price}</span>{" "}
                <span className="text-base text-gray-500">/Month</span>
              </h2>

              <ul className="space-y-2 flex-grow">
                {item.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <span className="text-green-500">
                      <CircleCheck />
                    </span>
                    <h2>{feature}</h2>
                  </li>
                ))}
              </ul>

              <div className="flex justify-center items-end mt-15">
                <button className="p-2 cursor-pointer rounded-md bg-gradient-to-r from-orange-500 to-orange-800 text-white hover:opacity-90 transition">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Pricing;
