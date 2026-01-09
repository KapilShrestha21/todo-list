import { useEffect, useState } from "react";

export const Meteors = ({ number = 20 }) => {
  const [meteors, setMeteors] = useState([]);

  useEffect(() => {
    setMeteors(
      Array.from({ length: number }).map(() => ({
        left: Math.random() * 100,
        delay: Math.random() * 5,
        duration: Math.random() * 5 + 5,
      }))
    );
  }, [number]);

  return (
    <>
      {meteors.map((meteor, idx) => (
        <span
          key={idx}
          className="absolute top-0 h-0.5 w-2 rounded-4xl bg-gray-200"
          style={{
            left: `${meteor.left}%`,
            animation: `var(--animate-meteor-effect)`,
            animationDelay: `${meteor.delay}s`,
            animationDuration: `${meteor.duration}s`,
          }}
        />
      ))}
    </>
  );
};
