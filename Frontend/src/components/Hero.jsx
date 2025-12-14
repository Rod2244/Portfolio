import Terminal from "./Terminal";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <motion.section
      className="h-screen flex flex-col justify-center items-center text-center px-4"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <h1 className="text-5xl md:text-7xl text-neon animate-pulse">
        Blazing Phoenix
      </h1>
      <p className="mt-4 text-gray-400 text-lg">
        Web Developer | Gamer UI Designer
      </p>
      <div className="mt-8 w-full max-w-md">
        <Terminal />
      </div>
    </motion.section>
  );
}
