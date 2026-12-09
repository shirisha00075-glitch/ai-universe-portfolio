
import { motion } from "framer-motion";
import {
  Code2,
  Bot,
  Workflow,
  Palette,
  Video,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "Web Development",
    description:
      "Building modern, responsive websites and powerful web applications with elegant design and seamless functionality.",
    icon: Code2,
    tags: ["Websites", "Web Apps", "Responsive Design"],
  },
  {
    number: "02",
    title: "AI Assistants",
    description:
      "Creating intelligent AI assistants and chatbots that understand users, answer questions and simplify everyday tasks.",
    icon: Bot,
    tags: ["AI Chatbots", "Virtual Assistants", "Smart Support"],
  },
  {
    number: "03",
    title: "AI Automation",
    description:
      "Transforming repetitive business tasks into intelligent automated workflows that save time and improve productivity.",
    icon: Workflow,
    tags: ["Workflows", "Business Automation", "AI Tools"],
  },
  {
    number: "04",
    title: "Graphic Designing",
    description:
      "Designing meaningful visual experiences, creative graphics and memorable brand identities.",
    icon: Palette,
    tags: ["Branding", "Social Media", "Visual Design"],
  },
  {
    number: "05",
    title: "AI Video Generation",
    description:
      "Turning creative ideas into engaging videos using AI-powered video generation and visual storytelling.",
    icon: Video,
    tags: ["AI Videos", "Creative Content", "Visual Stories"],
  },
  {
    number: "06",
    title: "Animation & Motion Design",
    description:
      "Bringing digital experiences to life through smooth animations, motion graphics and interactive visuals.",
    icon: Sparkles,
    tags: ["Motion Graphics", "Animation", "Interactive Design"],
  },
];

export default function Services() {
  return (
    <section className="services-section" id="services">
      <div className="services-container">
        <motion.div
          className="services-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <span className="services-eyebrow">
            WHAT I CAN DO
          </span>

          <h2>
            Services & <span>Solutions.</span>
          </h2>

          <p>
            Combining technology, artificial intelligence and creativity
            to transform ideas into meaningful digital experiences.
          </p>
        </motion.div>

        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.a
                className="service-card"
                href="#projects"
                aria-label={`Explore projects related to ${service.title}`}
                key={service.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                }}
              >
                <div className="service-card-top">
                  <span className="service-number">
                    {service.number}
                  </span>

                  <div className="service-icon">
                    <Icon size={25} strokeWidth={1.5} />
                  </div>
                </div>

                <h3>{service.title}</h3>

                <p className="service-description">
                  {service.description}
                </p>

                <div className="service-tags">
                  {service.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <div className="service-card-bottom">
                  <span>Explore projects</span>
                  <ArrowUpRight size={19} />
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>

      <style>{`
        .services-section {
          position: relative;
          width: 100%;
          padding: 120px 10%;
          background: #0B0B0B;
          color: #E9E2D8;
          overflow: hidden;
        }

        .services-container {
          max-width: 1400px;
          margin: 0 auto;
        }

        .services-heading {
          max-width: 720px;
          margin-bottom: 65px;
        }

        .services-eyebrow {
          display: inline-block;
          margin-bottom: 18px;
          color: #C6A15B;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 4px;
        }

        .services-heading h2 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(38px, 5vw, 58px);
          font-weight: 500;
          line-height: 1.2;
          color: #E9E2D8;
        }

        .services-heading h2 span {
          color: #C6A15B;
          font-style: italic;
        }

        .services-heading p {
          margin-top: 20px;
          max-width: 590px;
          color: #807A76;
          font-size: 15px;
          line-height: 1.9;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 22px;
        }

        .service-card {
          position: relative;
          display: flex;
          flex-direction: column;
          min-height: 330px;
          padding: 30px;
          color: inherit;
          text-decoration: none;
          background: #171514;
          border: 1px solid rgba(198, 161, 91, 0.16);
          transition:
            transform 0.35s ease,
            border-color 0.35s ease,
            background 0.35s ease;
        }

        .service-card:hover {
          transform: translateY(-7px);
          border-color: rgba(198, 161, 91, 0.65);
          background: #201C18;
        }

        .service-card:focus-visible {
          outline: 2px solid #E9C98B;
          outline-offset: 4px;
        }

        .service-card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 32px;
        }

        .service-number {
          color: #807A76;
          font-size: 12px;
          letter-spacing: 2px;
        }

        .service-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 49px;
          height: 49px;
          color: #C6A15B;
          border: 1px solid rgba(198, 161, 91, 0.35);
          border-radius: 50%;
          transition:
            background 0.3s ease,
            color 0.3s ease;
        }

        .service-card:hover .service-icon {
          color: #0B0B0B;
          background: #C6A15B;
        }

        .service-card h3 {
          margin-bottom: 14px;
          color: #E9E2D8;
          font-family: 'Playfair Display', serif;
          font-size: 23px;
          font-weight: 500;
        }

        .service-description {
          color: #938B83;
          font-size: 13px;
          line-height: 1.9;
        }

        .service-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 23px;
        }

        .service-tags span {
          padding: 7px 10px;
          color: #C6A15B;
          background: rgba(198, 161, 91, 0.07);
          border: 1px solid rgba(198, 161, 91, 0.15);
          font-size: 10px;
          letter-spacing: 0.3px;
        }

        .service-card-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: auto;
          padding-top: 25px;
          color: #C6A15B;
          font-size: 12px;
          letter-spacing: 0.5px;
        }

        @media (max-width: 1050px) {
          .services-section {
            padding: 100px 7%;
          }

          .services-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 600px) {
          .services-section {
            padding: 80px 6%;
          }

          .services-heading {
            margin-bottom: 40px;
          }

          .services-grid {
            grid-template-columns: 1fr;
            gap: 17px;
          }

          .service-card {
            min-height: 310px;
            padding: 25px;
          }
        }
      `}</style>
    </section>
  );
}
