import React from "react";
import CodePhoto from "../assets/code.jpg";
import { checklistItems } from "../constants";
import { CircleCheck } from "lucide-react";

const WorkflowSection = () => {
  return (
    <section id="workflow" className="w-[90%] mx-auto">
      <div>
        <h1 className="text-5xl text-center mb-10">
          Accelerate your {""}{" "}
          <span className="bg-gradient-to-r from-orange-500 to-red-800 text-transparent bg-clip-text">
            coding workflow
          </span>
        </h1>
      </div>
      <div>
        <div className="flex flex-col md:px-26 sm:px-15 lg:flex-row gap-4">
          <div className="w-full lg:w-1/2 p-3">
            <img
              src={CodePhoto}
              alt="Coding Photo"
              className=" w-full h-full rounded-xl"
            />
          </div>
          <div className="w-full lg:w-1/2 p-10">
            {checklistItems.map((item, index) => (
              <div key={index} className="flex gap-4 mb-10">
                <div className="text-green-500">
                  <CircleCheck />
                </div>
                <div className="flex flex-col gap-2">
                  <h3>{item.title}</h3>
                  <p className="text-zinc-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkflowSection;
