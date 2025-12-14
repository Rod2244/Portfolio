import Hero from "../components/Hero";
import ProjectCard from "../components/ProjectCard";
import SkillBar from "../components/SkillBar";
import { projects } from "../data/projects";
import { skills } from "../data/skills";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <>
      <Hero />

      <motion.section
        id="projects"
        className="max-w-6xl mx-auto px-6 py-20"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl text-neon mb-6">Projects</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map(p => (
            <ProjectCard key={p.title} {...p} />
          ))}
        </div>
      </motion.section>

      <motion.section
        id="about"
        className="max-w-6xl mx-auto px-6 py-20"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl text-neon mb-6">Skills</h2>
        <div className="space-y-4">
          {skills.map(s => (
            <SkillBar key={s.skill} {...s} />
          ))}
        </div>
      </motion.section>
    </>
  );
}
