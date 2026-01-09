import React from "react";
import { Meteors } from "../ui/Meteors";

export function MeteorsDemo({ children }) {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-gray-900">
      {/* Meteor animation background */}
      <Meteors number={50} />

      {/* Overlay your content */}
      <div className="relative z-10 w-full h-full flex items-center justify-center">
        {children}
      </div>
    </div>
  );
}
