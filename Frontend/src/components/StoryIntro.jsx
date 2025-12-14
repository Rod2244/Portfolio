import { motion } from "framer-motion";
import { useState } from "react";

export default function StoryIntro({ onFinish }) {
  const story = [
    "Year 2025...",
    "A developer awakens.",
    "Code is the weapon.",
    "Creativity is the power.",
    "Press START."
  ];

  const [index, setIndex] = useState(0);

  return (
    <motion.div
      className="fixed inset-0 bg-black flex flex-col justify-center items-center text-center z-50"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.p
        key={index}
        className="text-neon text-2xl mb-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {story[index]}
      </motion.p>

      <button
        onClick={() =>
          index < story.length - 1 ? setIndex(index + 1) : onFinish()
        }
        className="px-6 py-3 border border-neon text-neon hover:bg-neon hover:text-black transition"
      >
        {index < story.length - 1 ? "Next" : "Start"}
      </button>
    </motion.div>
  );
}
