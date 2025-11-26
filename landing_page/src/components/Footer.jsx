import React from "react";
import { communityLinks, platformLinks, resourcesLinks } from "../constants";

const Footer = () => {
  return (
    <div className="w-[85%] mx-auto flex flex-wrap mb-10 space-x-60">
      <div className="grid gap-2 text-xl">
        <h2>Resources</h2>
        {resourcesLinks.map((link, index) => (
          <div key={index} className="leading-3 text-sm text-zinc-400">
            <a href={link.href}>{link.text}</a>
          </div>
        ))}
      </div>
      <div className="grid gap-2 text-xl">
        <h2>Platform</h2>
        {platformLinks.map((link, index) => (
          <div key={index} className="leading-3 text-sm text-zinc-400">
            <a href={link.href}>{link.text}</a>
          </div>
        ))}
      </div>
      <div className="grid gap-2 text-xl">
        <h2>Community</h2>
        {communityLinks.map((link, index) => (
          <div key={index} className="leading-3 text-sm text-zinc-400">
            <a href={link.href}>{link.text}</a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Footer;
