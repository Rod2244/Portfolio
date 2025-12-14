import { motion } from "framer-motion";

export default function ProjectCard({ title, desc, tech }) {
  return (
    <motion.div
      className="bg-black/40 border border-neon rounded-xl p-5 hover:scale-105 transition cursor-pointer"
      whileHover={{ scale: 1.05, rotate: 1 }}
    >
      <h3 className="text-xl text-neon">{title}</h3>
      <p className="text-gray-400 mt-2">{desc}</p>
      <div className="flex flex-wrap gap-2 mt-3">
        {tech.map(t => (
          <span
            key={t}
            className="text-xs border border-accent px-2 py-1 rounded"
          >
            {t}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
