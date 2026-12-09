
import { motion } from "framer-motion";
import {
  Code2,
  Globe,
  Database,
  BrainCircuit,
  Wrench,
  Terminal,
  Sparkles,
} from "lucide-react";

const skillGroups = [
  {
    number: "01",
    title: "Programming",
    subtitle: "Building logic & solving problems",
    icon: Code2,
    skills: ["Python", "C", "JavaScript"],
  },
  {
    number: "02",
    title: "Web Development",
    subtitle: "Creating modern web experiences",
    icon: Globe,
    skills: ["HTML", "CSS", "React", "TypeScript"],
  },
  {
    number: "03",
    title: "Database",
    subtitle: "Working with structured data",
    icon: Database,
    skills: ["SQL", "MongoDB"],
  },
  {
    number: "04",
    title: "AI & Intelligence",
    subtitle: "Exploring intelligent technologies",
    icon: BrainCircuit,
    skills: ["AI Fundamentals", "AI Agents", "Hugging Face"],
  },
  {
    number: "05",
    title: "Tools & Platforms",
    subtitle: "Developing with modern tools",
    icon: Wrench,
    skills: ["Git", "GitHub", "VS Code"],
  },
];

export default function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">
        <motion.div
          className="skills-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="skills-eyebrow">
            <Sparkles size={15} />
            MY EXPERTISE
          </span>

          <h2>
            Skills & <span>Technologies.</span>
          </h2>

          <p>
            The technologies and tools I explore to transform
            ideas into meaningful digital experiences.
          </p>
        </motion.div>

        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.div
                className="skill-card"
                key={group.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.12,
                }}
              >
                <div className="skill-card-top">
                  <span>{group.number} / SKILLS</span>
                  <Icon size={25} strokeWidth={1.5} />
                </div>

                <h3>{group.title}</h3>
                <p className="skill-subtitle">{group.subtitle}</p>

                <div className="skill-tags">
                  {group.skills.map((skill, skillIndex) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: index * 0.12 + skillIndex * 0.08,
                      }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>

                <div className="skill-card-line" />
              </motion.div>
            );
          })}
        </div>

        <motion.div
          className="skills-bottom"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Terminal size={20} />
          <span>
            Always learning. Always building. Always evolving.
          </span>
        </motion.div>
      </div>

      <style>{`
        .skills-section {
          position: relative;
          isolation: isolate;
          width: 100%;
          padding: 125px 8% 120px;
          overflow: hidden;
          color: #E9E2D8;
          background: #0B0B0B;
          font-family: 'Inter', sans-serif;
        }

        .skills-section::before {
          content: "";
          position: absolute;
          z-index: -1;
          right: -180px;
          top: 15%;
          width: 420px;
          height: 420px;
          border: 1px solid rgba(198, 161, 91, .08);
          border-radius: 50%;
          box-shadow:
            0 0 0 50px rgba(198, 161, 91, .018),
            0 0 0 100px rgba(198, 161, 91, .012);
          pointer-events: none;
        }

        .skills-container {
          max-width: 1350px;
          margin: 0 auto;
        }

        .skills-heading {
          max-width: 720px;
          margin-bottom: 65px;
        }

        .skills-eyebrow {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #C6A15B;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 3px;
        }

        .skills-eyebrow svg {
          color: #E9C98B;
        }

        .skills-heading h2 {
          margin-top: 23px;
          color: #E9E2D8;
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(40px, 5.5vw, 70px);
          font-weight: 400;
          line-height: 1.2;
        }

        .skills-heading h2 span {
          color: #C6A15B;
          font-style: italic;
        }

        .skills-heading > p {
          max-width: 550px;
          margin-top: 20px;
          color: #807A76;
          font-size: 15px;
          line-height: 1.9;
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
        }

        .skill-card {
          position: relative;
          display: flex;
          flex-direction: column;
          min-height: 255px;
          padding: 28px;
          overflow: hidden;
          border: 1px solid rgba(198, 161, 91, .17);
          border-radius: 5px;
          background:
            radial-gradient(
              circle at 100% 0%,
              rgba(198, 161, 91, .07),
              transparent 45%
            ),
            #242121;
          transition:
            transform .35s ease,
            border-color .35s ease,
            background .35s ease;
        }

        .skill-card:hover {
          transform: translateY(-6px);
          border-color: rgba(233, 201, 139, .55);
          background: #292524;
        }

        .skill-card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: #C6A15B;
          font-size: 10px;
          letter-spacing: 2px;
        }

        .skill-card-top svg {
          color: #E9C98B;
        }

        .skill-card h3 {
          margin-top: 28px;
          color: #E9E2D8;
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 25px;
          font-weight: 500;
        }

        .skill-subtitle {
          margin-top: 9px;
          color: #807A76;
          font-size: 12px;
          line-height: 1.7;
        }

        .skill-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 9px;
          margin-top: 24px;
          margin-bottom: 22px;
        }

        .skill-tags span {
          padding: 8px 12px;
          border: 1px solid rgba(198, 161, 91, .24);
          border-radius: 3px;
          color: #E9C98B;
          background: rgba(198, 161, 91, .055);
          font-size: 11px;
          letter-spacing: .3px;
          transition: all .3s ease;
        }

        .skill-tags span:hover {
          border-color: #C6A15B;
          color: #0B0B0B;
          background: #C6A15B;
        }

        .skill-card-line {
          width: 35px;
          height: 1px;
          margin-top: auto;
          background: #C6A15B;
          transition: width .35s ease;
        }

        .skill-card:hover .skill-card-line {
          width: 100%;
          background: #E9C98B;
        }

        .skills-bottom {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 13px;
          margin-top: 55px;
          color: #807A76;
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 17px;
          font-style: italic;
          text-align: center;
        }

        .skills-bottom svg {
          flex-shrink: 0;
          color: #C6A15B;
        }

        @media (max-width: 1000px) {
          .skills-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 650px) {
          .skills-section {
            padding: 80px 6%;
          }

          .skills-heading {
            margin-bottom: 40px;
          }

          .skills-heading h2 {
            font-size: 42px;
          }

          .skills-grid {
            grid-template-columns: 1fr;
          }

          .skill-card {
            min-height: 230px;
            padding: 25px;
          }

          .skills-bottom {
            font-size: 15px;
            line-height: 1.7;
          }
        }
      `}</style>
    </section>
  );
}
