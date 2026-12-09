
import { motion } from "framer-motion";
import {
  Code2,
  BrainCircuit,
  Laptop,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

const expertise = [
  {
    number: "01",
    title: "Full-Stack Development",
    description:
      "Creating modern, responsive web applications with thoughtful user experiences.",
    icon: Code2,
  },
  {
    number: "02",
    title: "Artificial Intelligence",
    description:
      "Exploring AI-powered solutions and intelligent features for practical applications.",
    icon: BrainCircuit,
  },
  {
    number: "03",
    title: "Creative Problem Solving",
    description:
      "Turning ideas into useful digital products through continuous learning and experimentation.",
    icon: Laptop,
  },
];

export default function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">
        <motion.div
          className="about-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="about-eyebrow">
            <Sparkles size={15} />
            GET TO KNOW ME
          </span>

          <h2>
            Beyond the <span>Code.</span>
          </h2>

          <p>
            A little about my journey, passion and the ideas
            I love bringing to life.
          </p>
        </motion.div>

        <div className="about-grid">
          <motion.div
            className="about-main-card"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          >
            <div className="about-card-top">
              <span>01 / ABOUT ME</span>
              <span className="about-card-star">✳</span>
            </div>

            <h3>
              Hello, I'm <span>Mudavath Shirisha.</span>
            </h3>

            <p>
              I am an aspiring Full-Stack Developer with AI,
              passionate about creating meaningful digital
              experiences and exploring the possibilities
              of intelligent technology.
            </p>

            <p>
              My journey is driven by curiosity, continuous
              learning and the excitement of turning ideas
              into practical applications. I enjoy exploring
              modern technologies, developing projects and
              finding creative solutions to real-world problems.
            </p>

            <div className="about-signature">
              <span>Curiosity. Creativity. Code.</span>
              <ArrowUpRight size={21} />
            </div>
          </motion.div>

          <motion.div
            className="about-side"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          >
            <div className="about-side-heading">
              <span>WHAT I FOCUS ON</span>
              <div />
            </div>

            {expertise.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  className="expertise-card"
                  key={item.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.15,
                    duration: 0.6,
                  }}
                >
                  <div className="expertise-top">
                    <span>{item.number}</span>
                    <Icon size={23} strokeWidth={1.5} />
                  </div>

                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>

      <style>{`
        .about-section {
          position: relative;
          isolation: isolate;
          width: 100%;
          padding: 125px 8% 130px;
          overflow: hidden;
          color: #E9E2D8;
          background: #0B0B0B;
          font-family: 'Inter', sans-serif;
        }

        .about-section::before {
          content: "";
          position: absolute;
          z-index: -1;
          top: 10%;
          left: -180px;
          width: 430px;
          height: 430px;
          border: 1px solid rgba(198, 161, 91, .08);
          border-radius: 50%;
          box-shadow:
            0 0 0 45px rgba(198, 161, 91, .018),
            0 0 0 90px rgba(198, 161, 91, .012);
        }

        .about-container {
          max-width: 1350px;
          margin: 0 auto;
        }

        .about-heading {
          max-width: 700px;
          margin-bottom: 65px;
        }

        .about-eyebrow {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #C6A15B;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 3px;
        }

        .about-eyebrow svg {
          color: #E9C98B;
        }

        .about-heading h2 {
          margin-top: 23px;
          color: #E9E2D8;
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(43px, 5.5vw, 72px);
          font-weight: 400;
          line-height: 1.15;
        }

        .about-heading h2 span {
          color: #C6A15B;
          font-style: italic;
        }

        .about-heading > p {
          max-width: 540px;
          margin-top: 20px;
          color: #807A76;
          font-size: 16px;
          line-height: 1.8;
        }

        .about-grid {
          display: grid;
          grid-template-columns: 1.1fr .9fr;
          gap: 28px;
          align-items: stretch;
        }

        .about-main-card {
          position: relative;
          display: flex;
          flex-direction: column;
          min-height: 570px;
          padding: 42px;
          border: 1px solid rgba(198, 161, 91, .2);
          border-radius: 5px;
          background:
            radial-gradient(
              ellipse at 90% 0%,
              rgba(198, 161, 91, .09),
              transparent 45%
            ),
            #242121;
        }

        .about-card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: #C6A15B;
          font-size: 11px;
          letter-spacing: 2px;
        }

        .about-card-star {
          color: #E9C98B;
          font-size: 35px;
        }

        .about-main-card h3 {
          margin-top: 70px;
          color: #E9E2D8;
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(30px, 3.3vw, 43px);
          font-weight: 400;
          line-height: 1.35;
        }

        .about-main-card h3 span {
          color: #E9C98B;
        }

        .about-main-card > p {
          margin-top: 25px;
          color: #B3AAA2;
          font-size: 15px;
          line-height: 1.95;
        }

        .about-signature {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: auto;
          padding-top: 40px;
          color: #C6A15B;
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 19px;
          font-style: italic;
        }

        .about-signature svg {
          color: #E9C98B;
        }

        .about-side {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .about-side-heading {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-bottom: 7px;
          color: #C6A15B;
          font-size: 11px;
          letter-spacing: 2.5px;
        }

        .about-side-heading div {
          flex: 1;
          height: 1px;
          background: rgba(198, 161, 91, .25);
        }

        .expertise-card {
          padding: 25px 27px;
          border: 1px solid rgba(198, 161, 91, .14);
          border-radius: 5px;
          background: #242121;
          transition:
            transform .35s ease,
            border-color .35s ease,
            background .35s ease;
        }

        .expertise-card:hover {
          transform: translateY(-4px);
          border-color: rgba(233, 201, 139, .55);
          background: #292524;
        }

        .expertise-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: #C6A15B;
          font-size: 12px;
        }

        .expertise-top svg {
          color: #E9C98B;
        }

        .expertise-card h4 {
          margin-top: 20px;
          color: #E9E2D8;
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 22px;
          font-weight: 500;
        }

        .expertise-card p {
          margin-top: 10px;
          color: #807A76;
          font-size: 13px;
          line-height: 1.8;
        }

        @media (max-width: 900px) {
          .about-section {
            padding: 95px 6%;
          }

          .about-grid {
            grid-template-columns: 1fr;
          }

          .about-main-card {
            min-height: 480px;
          }

          .about-main-card h3 {
            margin-top: 45px;
          }
        }

        @media (max-width: 600px) {
          .about-section {
            padding: 75px 6%;
          }

          .about-heading {
            margin-bottom: 40px;
          }

          .about-heading h2 {
            font-size: 43px;
          }

          .about-main-card {
            min-height: auto;
            padding: 27px 23px;
          }

          .about-main-card h3 {
            margin-top: 40px;
            font-size: 32px;
          }

          .about-main-card > p {
            font-size: 14px;
          }

          .about-signature {
            margin-top: 35px;
            font-size: 16px;
          }

          .expertise-card {
            padding: 23px;
          }
        }
      `}</style>
    </section>
  );
}
