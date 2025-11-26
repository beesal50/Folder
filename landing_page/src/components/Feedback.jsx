import React from "react";
import { testimonials } from "../constants";

const Feedback = () => {
  return (
    <section id="feedback" className="w-[90%] mx-auto">
      <h1 className="text-center mt-10 lg:mt-30 text-5xl text-orange-400">
        What People are Saying
      </h1>
      <div className="grid lg:grid-cols-3 w-fit gap-14 mt-10 md:mt-15 lg:mt-20 p-10">
        {testimonials.map((testimonial, index) => (
          <div
            key={index}
            className="flex flex-col gap-5 bg-gray-900 p-6 rounded-xl"
          >
            <div className="leading-snug text-zinc-400">{testimonial.text}</div>
            <div className="flex gap-3">
              <div>
                <img
                  className="rounded-full h-16 w-16"
                  src={testimonial.image}
                  alt={testimonial.user}
                />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-zinc-100 font-semibold">
                  {testimonial.user}
                </span>
                <span className="text-sm italic text-zinc-600">
                  {testimonial.company}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <span className=" mt-10 mb-10 block border-b w-[95%] mx-auto border-gray-300"></span>
    </section>
  );
};

export default Feedback;
