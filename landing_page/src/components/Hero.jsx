import React from "react";
import Video1 from "../assets/video1.mp4";
import Video2 from "../assets/video2.mp4";

const Hero = () => {
  return (
    <section id="home" className="w-full">
      <div className="flex flex-col justify-center items-center">
        <h1 className="mt-[7rem] text-6xl flex flex-col items-center">
          VirtualR build tools {""}
          <span className="bg-gradient-to-r from-orange-500 to-red-800 text-transparent bg-clip-text">
            for developers
          </span>
        </h1>
        <p className="m-[2.5rem] lg:px-[2.5rem] mx-auto">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe
          accusantium nisi maxime mollitia in aperiam fugit deserunt vel. In,
          praesentium!
        </p>
        <div className="flex space-x-8">
          <button className="px-4 py-2 cursor-pointer rounded-md bg-gradient-to-r from-orange-500 to-orange-800 text-white hover:scale-90 transition">
            Start for free
          </button>

          <button className="px-4 py-2 text-sm border rounded-md cursor-pointer hover:border-orange-500 hover:scale-90 transition">
            Documentation
          </button>
        </div>
        <div className="flex flex-col md:flex-col lg:flex-row my-[3rem] lg:my-[4rem] space-y-12 lg:space-y-0 lg:space-x-6 px-40 lg:px-20 items-center">
          <video
            autoPlay
            loop
            muted
            className=" w-full h-1/2 lg:w-1/2 rounded-lg border border-amber-700"
            src={Video1}
          ></video>
          <video
            autoPlay
            loop
            muted
            className="w-full h-1/2 lg:w-1/2 rounded-lg border border-amber-700"
            src={Video2}
          ></video>
        </div>
      </div>
    </section>
  );
};

export default Hero;
