
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Sparkles,
  Code2,
  BrainCircuit,
  ExternalLink,
  GitBranch,
} from "lucide-react";

const projects = [
  {
    number: "01",
    category: "FULL-STACK DEVELOPMENT · AI",
    filter: "Web Development",
    title: "Bella Beauty Salon",
    description:
      "A luxury beauty salon management platform where customers can explore services and book appointments online. Includes an AI-powered customer assistant, service management and a business dashboard to help streamline daily salon operations.",
    technologies: [
      "React",
      "TypeScript",
      "TanStack Router",
      "Tailwind CSS",
      "Supabase",
      "Gemini AI",
    ],
    icon: Sparkles,
    featured: true,
    liveDemo: "https://lan-business-suite.shirisha00075.workers.dev",
    github: "https://github.com/shirisha00075-glitch/lan-business-suite",
  },
  {
    number: "02",
    category: "ARTIFICIAL INTELLIGENCE",
    filter: "AI Assistants",
    title: "AI Business Assistant",
    description:
      "An intelligent business assistant concept designed to help businesses manage customer enquiries, appointments and everyday operations.",
    technologies: ["AI", "React", "TypeScript"],
    icon: BrainCircuit,
    featured: false,
  },
  {
    number: "03",
    category: "FULL-STACK DEVELOPMENT",
    filter: "Web Development",
    title: "VELORA Restaurant Platform",
    description:
      "A modern full-stack restaurant platform built for a seamless dining experience. Customers can create accounts, explore interactive food menus, add items to their cart, place orders and reserve tables. Includes an admin dashboard for managing restaurant operations and orders.",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
      "Cloudflare",
    ],
    icon: Sparkles,
    featured: true,
    liveDemo: "https://velora-restaurant.shirisha00075.workers.dev/",
    github: "https://github.com/shirisha00075-glitch/velora-restaurant",
  },
];

const filters = [
  "Web Development",
  "AI Assistants",
  "AI Automation",
  "Graphic Designing",
  "AI Video Generation",
  "Animation & Motion Design",
  "Other",
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter(
          (project) => project.filter === activeFilter
        );

  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">
        <motion.div
          className="projects-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="projects-eyebrow">
            <Sparkles size={15} />
            SELECTED WORK
          </span>

          <h2>
            Projects &<span> Experience.</span>
          </h2>

          <p>
            Turning ideas into meaningful digital experiences
            through creativity, technology and innovation.
          </p>
        </motion.div>

        <motion.div
          className="project-filters"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          aria-label="Filter projects by category"
        >
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={`project-filter ${
                activeFilter === filter ? "active" : ""
              }`}
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
            >
              {filter}
            </button>
          ))}
        </motion.div>

        <div className="projects-grid">
          <AnimatePresence mode="wait">
            {filteredProjects.length > 0 ? (
              filteredProjects.map((project, index) => {
                const Icon = project.icon;

                return (
                  <motion.article
                    className={`project-card ${
                      project.featured ? "project-featured" : ""
                    }`}
                    key={project.number}
                    layout
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 15 }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.07,
                    }}
                  >
                    <div className="project-card-top">
                      <span>{project.number} / PROJECT</span>
                      <Icon size={25} strokeWidth={1.5} />
                    </div>

                    <span className="project-category">
                      {project.category}
                    </span>

                    <h3>{project.title}</h3>

                    <p className="project-description">
                      {project.description}
                    </p>

                    <div className="project-tech">
                      {project.technologies.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>

                    {project.liveDemo || project.github ? (
                      <div className="project-links">
                        {project.liveDemo && (
                          <a
                            href={project.liveDemo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-link"
                          >
                            <ExternalLink size={15} />
                            Live Demo
                          </a>
                        )}

                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-link"
                          >
                            <GitBranch size={16} />
                            GitHub
                          </a>
                        )}
                      </div>
                    ) : (
                      <div className="project-card-bottom">
                        <span>PERSONAL PROJECT</span>
                        <ArrowUpRight size={20} />
                      </div>
                    )}
                  </motion.article>
                );
              })
            ) : (
              <motion.div
                className="projects-empty"
                key="empty"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <Sparkles size={28} />
                <h3>Something Creative Is Coming.</h3>
                <p>
                  New projects and experiments in this category
                  will be showcased here soon.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <motion.div
          className="projects-footer"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Code2 size={20} />
          <span>
            Every project is another opportunity to learn and create.
          </span>
        </motion.div>
      </div>

      <style>{`
        .projects-section {
          position: relative;
          isolation: isolate;
          width: 100%;
          padding: 125px 8% 120px;
          overflow: hidden;
          color: #E9E2D8;
          background: #0B0B0B;
          font-family: 'Inter', sans-serif;
        }

        .projects-section::before {
          content: "";
          position: absolute;
          z-index: -1;
          left: -190px;
          top: 20%;
          width: 430px;
          height: 430px;
          border: 1px solid rgba(198, 161, 91, .07);
          border-radius: 50%;
          box-shadow:
            0 0 0 50px rgba(198, 161, 91, .015),
            0 0 0 100px rgba(198, 161, 91, .01);
          pointer-events: none;
        }

        .projects-container {
          max-width: 1350px;
          margin: 0 auto;
        }

        .projects-heading {
          width: 100%;
          max-width: 720px;
          margin: 0 0 45px 0;
          text-align: left;
        }

        .projects-eyebrow {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #C6A15B;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 3px;
        }

        .projects-eyebrow svg {
          color: #E9C98B;
        }

        .projects-heading h2 {
          margin-top: 23px;
          color: #E9E2D8;
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(40px, 5.5vw, 70px);
          font-weight: 400;
          line-height: 1.2;
        }

        .projects-heading h2 span {
          color: #C6A15B;
          font-style: italic;
        }

        .projects-heading > p {
          max-width: 560px;
          margin-top: 20px;
          color: #807A76;
          font-size: 15px;
          line-height: 1.9;
        }

        .project-filters {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 12px;
          margin-bottom: 35px;
        }

        .project-filter {
          padding: 11px 19px;
          border: 1px solid rgba(198, 161, 91, .22);
          border-radius: 3px;
          color: #A39A93;
          background: transparent;
          font-size: 12px;
          font-family: 'Inter', sans-serif;
          letter-spacing: .3px;
          transition:
            color .3s ease,
            background .3s ease,
            border-color .3s ease;
        }

        .project-filter:hover,
        .project-filter.active {
          color: #0B0B0B;
          background: #C6A15B;
          border-color: #C6A15B;
        }

        .project-filter:focus-visible {
          outline: 2px solid #E9C98B;
          outline-offset: 4px;
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 22px;
        }

        .project-card {
          position: relative;
          display: flex;
          flex-direction: column;
          min-height: 370px;
          padding: 32px;
          overflow: hidden;
          border: 1px solid rgba(198, 161, 91, .17);
          border-radius: 5px;
          background:
            radial-gradient(
              circle at 100% 0%,
              rgba(198, 161, 91, .075),
              transparent 45%
            ),
            #242121;
          transition:
            transform .35s ease,
            border-color .35s ease,
            background .35s ease;
        }

        .project-card:hover {
          transform: translateY(-6px);
          border-color: rgba(233, 201, 139, .55);
          background: #292524;
        }

        .project-featured {
          border-color: rgba(198, 161, 91, .38);
          background:
            radial-gradient(
              ellipse at 100% 0%,
              rgba(198, 161, 91, .13),
              transparent 50%
            ),
            #242121;
        }

        .project-card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: #C6A15B;
          font-size: 10px;
          letter-spacing: 2px;
        }

        .project-card-top svg {
          color: #E9C98B;
        }

        .project-category {
          margin-top: 35px;
          color: #C6A15B;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 1.7px;
        }

        .project-card h3 {
          margin-top: 13px;
          color: #E9E2D8;
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(25px, 3vw, 34px);
          font-weight: 500;
        }

        .project-description {
          margin-top: 14px;
          color: #A39A93;
          font-size: 13px;
          line-height: 1.9;
        }

        .project-tech {
          display: flex;
          flex-wrap: wrap;
          gap: 9px;
          margin-top: 23px;
        }

        .project-tech span {
          padding: 7px 11px;
          border: 1px solid rgba(198, 161, 91, .23);
          border-radius: 3px;
          color: #E9C98B;
          background: rgba(198, 161, 91, .05);
          font-size: 10px;
        }

        .project-card-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: auto;
          padding-top: 25px;
          color: #807A76;
          font-size: 9px;
          letter-spacing: 2px;
        }

        .project-card-bottom svg {
          color: #C6A15B;
          transition: transform .3s ease;
        }

        .project-card:hover .project-card-bottom svg {
          transform: translate(4px, -4px);
          color: #E9C98B;
        }

        .project-links {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 12px;
          margin-top: auto;
          padding-top: 25px;
        }

        .project-link {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          padding: 11px 16px;
          border: 1px solid rgba(198, 161, 91, .35);
          border-radius: 3px;
          color: #E9C98B;
          background: rgba(198, 161, 91, .06);
          font-size: 11px;
          font-weight: 500;
          letter-spacing: .5px;
          text-decoration: none;
          transition:
            color .3s ease,
            background .3s ease,
            border-color .3s ease,
            transform .3s ease;
        }

        .project-link:hover {
          color: #0B0B0B;
          background: #C6A15B;
          border-color: #C6A15B;
          transform: translateY(-2px);
        }

        .project-link:focus-visible {
          outline: 2px solid #E9C98B;
          outline-offset: 4px;
        }

        .project-link svg {
          flex-shrink: 0;
        }

        .projects-empty {
          grid-column: 1 / -1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 280px;
          padding: 40px 25px;
          border: 1px solid rgba(198, 161, 91, .17);
          border-radius: 5px;
          background: #171514;
          text-align: center;
        }

        .projects-empty > svg {
          color: #C6A15B;
          margin-bottom: 20px;
        }

        .projects-empty h3 {
          color: #E9C98B;
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 26px;
          font-weight: 400;
        }

        .projects-empty p {
          max-width: 430px;
          margin-top: 12px;
          color: #807A76;
          font-size: 13px;
          line-height: 1.8;
        }

        .projects-footer {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 13px;
          margin-top: 55px;
          color: #807A76;
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 16px;
          font-style: italic;
          text-align: center;
        }

        .projects-footer svg {
          flex-shrink: 0;
          color: #C6A15B;
        }

        @media (max-width: 850px) {
          .projects-section {
            padding: 95px 6%;
          }

          .projects-grid {
            grid-template-columns: 1fr;
          }

          .project-card {
            min-height: 340px;
          }
        }

        @media (max-width: 600px) {
          .projects-section {
            padding: 80px 6%;
          }

          .projects-heading {
            margin-bottom: 35px;
          }

          .projects-heading h2 {
            font-size: 42px;
          }

          .project-filters {
            gap: 9px;
            margin-bottom: 28px;
          }

          .project-filter {
            padding: 10px 13px;
            font-size: 11px;
          }

          .project-card {
            min-height: 350px;
            padding: 25px;
          }

          .project-card h3 {
            font-size: 28px;
          }

          .projects-empty h3 {
            font-size: 23px;
          }

          .projects-footer {
            font-size: 14px;
            line-height: 1.7;
          }
        }
      `}</style>
    </section>
  );
}
