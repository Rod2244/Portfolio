import { motion } from "framer-motion";

export default function SkillBar({ skill, level }) {
  return (
    <div>
      <p className="text-sm mb-1">{skill}</p>
      <div className="w-full bg-gray-700 h-2 rounded">
        <motion.div
          className="h-2 bg-neon rounded"
          initial={{ width: 0 }}
          animate={{ width: `${level}%` }}
          transition={{ duration: 1 }}
        />
      </div>
    </div>
  );
}
