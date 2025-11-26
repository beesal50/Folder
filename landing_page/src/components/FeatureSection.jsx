import React from "react";
import { features } from "../constants";

const FeatureSection = () => {
  return (
    <section id="features" className="mx-[2.5rem] px-10">
      <div className="text-center">
        <span className="text-orange-600 uppercase font-semibold">Feature</span>
        <h1 className="mt-10 text-5xl">
          Easily build{" "}
          <span className="bg-gradient-to-r from-orange-500 to-red-800 text-transparent bg-clip-text">
            your code
          </span>
        </h1>
      </div>
      <div className="grid gap-10 grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-16 mb-20">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-zinc-900 p-6 rounded-lg flex gap-6 hover:scale-110 cursor-pointer transition 200s"
          >
            <div className="text-orange-600">{feature.icon}</div>
            <div className="grid gap-3">
              <h3 className="text-white font-semibold">{feature.text}</h3>
              <p className="text-zinc-400 text-sm">{feature.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeatureSection;
